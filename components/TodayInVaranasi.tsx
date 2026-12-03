"use client";

import { useEffect, useState } from "react";
import { clock, sunTimesIST } from "@/lib/sun";
import { TrackedNavLink } from "./TrackedNavLink";
import { IconCalendar, IconChevron, IconClock, IconStadium, IconWaves } from "./icons";

export type TodayMatch = { title: string; href: string; start: string; end: string; entry: string };
export type TodayFestival = { name: string; href: string; start: string; end: string };

const VARANASI = { lat: 25.3176, lon: 82.9739 };
const istDate = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / 864e5);
const inDays = (n: number) => (n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`);

/** Evening aarti start by season. The changeover date isn't fixed, so the in-between months show the range. */
function aartiTime(month: number) {
  if (month >= 11 || month <= 2) return { time: "About 6 pm", note: "Winter timing, Dashashwamedh Ghat" };
  if (month >= 4 && month <= 9) return { time: "About 7 pm", note: "Summer timing, Dashashwamedh Ghat" };
  return { time: "6–7 pm", note: "Timing shifts with the season this month" };
}

/**
 * A small box that is right every day without anyone editing the site: everything is worked out
 * in the visitor's browser from today's date and the match and festival dates we already store.
 */
export function TodayInVaranasi({ buildDate, matches, festivals, aartiHref }: { buildDate: string; matches: TodayMatch[]; festivals: TodayFestival[]; aartiHref: string | null }) {
  // Start from the build date so the server and browser render the same thing, then switch to the real date.
  const [today, setToday] = useState(buildDate);
  useEffect(() => setToday(istDate(new Date())), []);

  const sun = sunTimesIST(today, VARANASI.lat, VARANASI.lon);
  const aarti = aartiTime(Number(today.slice(5, 7)));
  const live = matches.find((m) => m.start <= today && today <= m.end);
  const next = matches.filter((m) => m.start > today).sort((a, b) => a.start.localeCompare(b.start))[0];
  const festival = festivals.filter((f) => f.end >= today).sort((a, b) => a.start.localeCompare(b.start))[0];
  const dateLabel = new Date(`${today}T12:00:00+05:30`).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Kolkata" });

  const stadium = live
    ? { value: "Match on today", note: `${live.title}${live.entry === "closed-door" ? ". Closed-door, no public entry" : ""}`, href: live.href }
    : next
      ? { value: `Next match ${inDays(daysBetween(today, next.start))}`, note: next.title, href: next.href }
      : { value: "No match announced", note: "We list a match the day it is official", href: "/stadium/matches/" };

  const tiles = [
    { key: "sun", Icon: IconClock, label: "Sunrise and sunset", value: `${clock(sun.sunrise)} · ${clock(sun.sunset)}`, note: "Approximate, for Varanasi", href: null as string | null },
    { key: "aarti", Icon: IconWaves, label: "Evening Ganga aarti", value: aarti.time, note: aarti.note, href: aartiHref },
    { key: "stadium", Icon: IconStadium, label: "At the stadium", ...stadium },
    ...(festival
      ? [
          {
            key: "festival",
            Icon: IconCalendar,
            label: "Next festival",
            value: festival.start <= today ? `${festival.name}: today` : `${festival.name} ${inDays(daysBetween(today, festival.start))}`,
            note: new Date(`${festival.start}T12:00:00+05:30`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }),
            href: festival.href,
          },
        ]
      : []),
  ];

  return (
    <section aria-labelledby="today-heading">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="today-heading" className="text-[1.35rem] font-bold">
          Today in Varanasi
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
                <TrackedNavLink href={t.href} event="discover_click" params={{ from: "home-today", to: t.href, group: "today" }} className="card relative block h-full p-3.5 pr-7 transition-transform hover:-translate-y-0.5">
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
