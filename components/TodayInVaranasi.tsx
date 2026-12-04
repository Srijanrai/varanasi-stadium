"use client";

import { useEffect, useState } from "react";
import { clock, sunTimesIST } from "@/lib/sun";
import { TrackedNavLink } from "./TrackedNavLink";
import { IconCalendar, IconChevron, IconClock, IconStadium, IconWaves } from "./icons";

export type TodayMatch = { title: string; href: string; start: string; end: string; entry: string };
type Lang = "en" | "hi";
export type TodayFestival = { name: string; href: string; start: string; end: string };

const VARANASI = { lat: 25.3176, lon: 82.9739 };
const istDate = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
const inDays = (n: number, hi: boolean) => (hi ? (n === 0 ? "आज" : n === 1 ? "कल" : `${n} दिन में`) : n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`);
/** "6:28 am" -> "सुबह 6:28" */
const clockHi = (minutes: number) => {
  const [time, half] = clock(minutes).split(" ");
  return `${half === "am" ? "सुबह" : "शाम"} ${time}`;
};

/** Evening aarti start by season. The changeover date isn't fixed, so the in-between months show the range. */
function aartiTime(month: number, hi: boolean) {
  if (month >= 11 || month <= 2) return hi ? { time: "शाम लगभग 6 बजे", note: "सर्दियों का समय, दशाश्वमेध घाट" } : { time: "About 6 pm", note: "Winter timing, Dashashwamedh Ghat" };
  if (month >= 4 && month <= 9) return hi ? { time: "शाम लगभग 7 बजे", note: "गर्मियों का समय, दशाश्वमेध घाट" } : { time: "About 7 pm", note: "Summer timing, Dashashwamedh Ghat" };
  return hi ? { time: "शाम 6–7 बजे", note: "इस महीने मौसम के साथ समय बदलता है" } : { time: "6–7 pm", note: "Timing shifts with the season this month" };
}

/**
 * A small box that is right every day without anyone editing the site: everything is worked out
 * in the visitor's browser from today's date and the match and festival dates we already store.
 */
export function TodayInVaranasi({ buildDate, matches, festivals, aartiHref, lang = "en" }: { buildDate: string; matches: TodayMatch[]; festivals: TodayFestival[]; aartiHref: string | null; lang?: Lang }) {
  const hi = lang === "hi";
  const locale = hi ? "hi-IN" : "en-IN";
  // Start from the build date so the server and browser render the same thing, then switch to the real date.
  const [today, setToday] = useState(buildDate);
  useEffect(() => setToday(istDate(new Date())), []);

  const sun = sunTimesIST(today, VARANASI.lat, VARANASI.lon);
  const aarti = aartiTime(Number(today.slice(5, 7)), hi);
  const live = matches.find((m) => m.start <= today && today <= m.end);
  const next = matches.filter((m) => m.start > today).sort((a, b) => a.start.localeCompare(b.start))[0];
  const festival = festivals.filter((f) => f.end >= today).sort((a, b) => a.start.localeCompare(b.start))[0];
  const dateLabel = new Date(`${today}T12:00:00+05:30`).toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

  const stadium = live
    ? { value: hi ? "आज मैच है" : "Match on today", note: `${live.title}${live.entry === "closed-door" ? (hi ? "। बंद दरवाज़ों में, दर्शकों की एंट्री नहीं" : ". Closed-door, no public entry") : ""}`, href: live.href }
    : next
      ? { value: hi ? `अगला मैच ${inDays(daysBetween(today, next.start), true)}` : `Next match ${inDays(daysBetween(today, next.start), false)}`, note: next.title, href: next.href }
      : { value: hi ? "कोई मैच घोषित नहीं" : "No match announced", note: hi ? "आधिकारिक होते ही हम मैच जोड़ देते हैं" : "We list a match the day it is official", href: hi ? "/hi/stadium/matches/" : "/stadium/matches/" };

  const tiles = [
    { key: "sun", Icon: IconClock, label: hi ? "सूर्योदय और सूर्यास्त" : "Sunrise and sunset", value: hi ? `${clockHi(sun.sunrise)} · ${clockHi(sun.sunset)}` : `${clock(sun.sunrise)} · ${clock(sun.sunset)}`, note: hi ? "वाराणसी के लिए, लगभग" : "Approximate, for Varanasi", href: null as string | null },
    { key: "aarti", Icon: IconWaves, label: hi ? "शाम की गंगा आरती" : "Evening Ganga aarti", value: aarti.time, note: aarti.note, href: aartiHref },
    { key: "stadium", Icon: IconStadium, label: hi ? "स्टेडियम में" : "At the stadium", ...stadium },
    ...(festival
      ? [
          {
            key: "festival",
            Icon: IconCalendar,
            label: hi ? "अगला त्योहार" : "Next festival",
            value: festival.start <= today ? `${festival.name}: ${hi ? "आज" : "today"}` : `${festival.name} ${inDays(daysBetween(today, festival.start), hi)}`,
            note: new Date(`${festival.start}T12:00:00+05:30`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }),
            href: festival.href,
          },
        ]
      : []),
  ];

  return (
    <section aria-labelledby="today-heading">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="today-heading" className="text-[1.35rem] font-bold">
          {hi ? "आज वाराणसी में" : "Today in Varanasi"}
        </h2>
        <p className="text-sm text-muted" suppressHydrationWarning>
          {dateLabel}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tiles.map((t) => {
          const body = (
            <>
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <t.Icon className="h-4 w-4 shrink-0" />
                {t.label}
              </span>
              <span className="mt-1.5 block font-semibold leading-snug">{t.value}</span>
              <span className="mt-0.5 block text-xs text-muted">{t.note}</span>
              {t.href && <IconChevron className="absolute top-3.5 right-3 h-4 w-4 text-muted" />}
            </>
          );
          return (
            <li key={t.key}>
              {t.href ? (
                <TrackedNavLink href={t.href} event="discover_click" params={{ from: hi ? "hi-home-today" : "home-today", to: t.href, group: "today" }} className="card relative block h-full p-3.5 pr-7 transition-transform hover:-translate-y-0.5">
                  {body}
                </TrackedNavLink>
              ) : (
                <div className="card relative h-full p-3.5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
