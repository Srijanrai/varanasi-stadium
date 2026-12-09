import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import { absoluteUrl } from "@/lib/site";

const Day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const Source = z.object({ label: z.string(), url: z.string().url() });

const CalendarEvent = z.object({
  /** Stable id: used for the page anchor and the .ics file name. */
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  nameHi: z.string(),
  start: Day,
  /** Last day, for festivals that run over several days. */
  end: Day.optional(),
  /** True when the tithi is known but the city still has to confirm the celebration date. */
  expected: z.boolean().default(false),
  where: z.string(),
  whereHi: z.string(),
  what: z.string(),
  whatHi: z.string(),
  /** Our own estimate from past years, labelled as such on the page. */
  crowd: z.enum(["very-high", "high", "moderate", "low"]),
  plan: z.string(),
  planHi: z.string(),
  /** Slug of the full guide in content/festivals, when we have one. */
  guide: z.string().optional(),
  /** A listing page for the main place. */
  place: z.string().optional(),
  /** Where a past-year figure or arrangement in the notes comes from. */
  source: Source.optional(),
});
export type CalendarEvent = z.infer<typeof CalendarEvent>;

const Calendar = z.object({
  year: z.number(),
  lastChecked: Day,
  dateSource: Source,
  events: z.array(CalendarEvent),
  /** Local events whose dates are only announced nearer the time. */
  unscheduled: z.array(z.object({ name: z.string(), nameHi: z.string(), note: z.string(), noteHi: z.string() })).default([]),
});
export type FestivalCalendar = z.infer<typeof Calendar>;

export const CALENDAR_PATH = "/festivals/2027/";
export const CALENDAR_PATH_HI = "/hi/festivals/2027/";

export const getFestivalCalendar = cache((): FestivalCalendar => {
  const file = path.join(process.cwd(), "content", "festival-calendar-2027.json");
  const data = Calendar.parse(JSON.parse(fs.readFileSync(file, "utf8")));
  data.events.sort((a, b) => a.start.localeCompare(b.start));
  return data;
});

const compact = (day: string) => day.replaceAll("-", "");
/** The day after, as YYYYMMDD: all-day calendar entries end on the day after the last day. */
function dayAfter(day: string) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10).replaceAll("-", "");
}
const escapeIcs = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
/** Calendar files must not have lines longer than 75 bytes; longer ones continue on the next line after a space. */
function fold(line: string) {
  const out: string[] = [];
  let current = "";
  let bytes = 0;
  for (const ch of line) {
    const size = Buffer.byteLength(ch);
    if (bytes + size > (out.length ? 74 : 75)) {
      out.push(current);
      current = "";
      bytes = 0;
    }
    current += ch;
    bytes += size;
  }
  out.push(current);
  return out.join("\r\n ");
}

/** A one-event calendar file (all-day, no reminder, no tracking) that phones and laptops can add directly. */
export function eventIcs(e: CalendarEvent, lastChecked: string) {
  const url = absoluteUrl(`${CALENDAR_PATH}#${e.id}`);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Varanasi Stadium Guide//Festival calendar//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${e.id}-${e.start}@varanasistadiumguide.com`,
    `DTSTAMP:${compact(lastChecked)}T000000Z`,
    `DTSTART;VALUE=DATE:${compact(e.start)}`,
    `DTEND;VALUE=DATE:${dayAfter(e.end ?? e.start)}`,
    `SUMMARY:${escapeIcs(`${e.name} (${e.nameHi}), Varanasi${e.expected ? " – expected date" : ""}`)}`,
    `LOCATION:${escapeIcs(`${e.where}, Varanasi`)}`,
    `DESCRIPTION:${escapeIcs(`${e.what} ${e.plan}\n\nDates can change. Check before you travel: ${url}`)}`,
    `URL:${url}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

/** Link that opens Google Calendar with the event filled in. */
export function googleCalendarHref(e: CalendarEvent) {
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.name}, Varanasi${e.expected ? " (expected date)" : ""}`,
    dates: `${compact(e.start)}/${dayAfter(e.end ?? e.start)}`,
    location: `${e.where}, Varanasi`,
    details: `${e.what} ${e.plan} Dates can change: ${absoluteUrl(`${CALENDAR_PATH}#${e.id}`)}`,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}
