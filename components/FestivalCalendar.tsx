"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { track } from "@/lib/track";
import { IconCalendar } from "./icons";

/** One festival, already in the page's language. */
export type CalendarItem = {
  id: string;
  name: string;
  start: string;
  end: string;
  /** Date and month as shown, formatted on the server so the browser cannot format them differently. */
  dateLabel: string;
  monthLabel: string;
  expected: boolean;
  where: string;
  what: string;
  crowd: "very-high" | "high" | "moderate" | "low";
  plan: string;
  guideHref?: string;
  placeHref?: string;
  source?: { label: string; url: string };
  icsHref: string;
  googleHref: string;
};

type Lang = "en" | "hi";

const TEXT = {
  en: {
    filterTitle: "What's on during my visit?",
    from: "Arriving",
    to: "Leaving",
    clear: "Show the whole year",
    none: "No major festival falls in these dates. The city runs normally, which is the easiest time for darshan and boat rides.",
    count: (n: number) => (n === 1 ? "1 festival during your visit" : `${n} festivals during your visit`),
    expected: "Expected date",
    where: "Where",
    plan: "Plan for",
    guide: "Read the full guide",
    place: "About the place",
    add: "Add to calendar",
    google: "Google Calendar",
    source: "Source",
    crowd: { "very-high": "Very heavy crowds", high: "Heavy crowds", moderate: "Busier than usual", low: "Normal day" },
  },
  hi: {
    filterTitle: "मेरी यात्रा के दिनों में क्या है?",
    from: "पहुँचने की तारीख़",
    to: "लौटने की तारीख़",
    clear: "पूरा साल दिखाएँ",
    none: "इन तारीख़ों में कोई बड़ा त्योहार नहीं है। शहर सामान्य चलता है, और दर्शन व नाव की सैर के लिए यह सबसे आसान समय है।",
    count: (n: number) => `आपकी यात्रा के दौरान ${n} त्योहार`,
    expected: "संभावित तारीख़",
    where: "कहाँ",
    plan: "ध्यान रखें",
    guide: "पूरी गाइड पढ़ें",
    place: "इस जगह के बारे में",
    add: "कैलेंडर में जोड़ें",
    google: "Google Calendar",
    source: "स्रोत",
    crowd: { "very-high": "बहुत ज़्यादा भीड़", high: "ज़्यादा भीड़", moderate: "रोज़ से ज़्यादा भीड़", low: "सामान्य दिन" },
  },
} as const;

const CROWD_STYLE: Record<CalendarItem["crowd"], string> = {
  "very-high": "bg-danger-tint text-danger",
  high: "bg-gold-tint text-gold-ink",
  moderate: "bg-soft text-ink",
  low: "bg-soft text-muted",
};

export function FestivalCalendar({ items, year, lang = "en" }: { items: CalendarItem[]; year: number; lang?: Lang }) {
  const t = TEXT[lang];
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const filtering = Boolean(from || to);

  const shown = useMemo(() => {
    if (!filtering) return items;
    const a = from || to;
    const b = to || from;
    const [lo, hi] = a <= b ? [a, b] : [b, a];
    return items.filter((i) => i.start <= hi && i.end >= lo);
  }, [items, from, to, filtering]);

  const months = useMemo(() => {
    const groups: { key: string; label: string; items: CalendarItem[] }[] = [];
    for (const item of shown) {
      const key = item.start.slice(0, 7);
      let g = groups.find((x) => x.key === key);
      if (!g) {
        g = { key, label: item.monthLabel, items: [] };
        groups.push(g);
      }
      g.items.push(item);
    }
    return groups;
  }, [shown]);

  const onPick = (which: "from" | "to", value: string) => {
    if (which === "from") setFrom(value);
    else setTo(value);
    if (value) track("calendar_filter", { lang });
  };

  return (
    <div>
      <section aria-labelledby="visit-filter" className="card p-5 sm:p-6">
        <h2 id="visit-filter" className="text-[1.3rem]">
          {t.filterTitle}
        </h2>
        <div className="mt-4 flex flex-wrap items-end gap-4">
          <label className="grid gap-1 text-sm font-medium">
            {t.from}
            <input
              type="date"
              value={from}
              min={`${year}-01-01`}
              max={`${year}-12-31`}
              onChange={(e) => onPick("from", e.target.value)}
              className="min-h-11 rounded-lg border border-border bg-card px-3 text-base"
            />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            {t.to}
            <input
              type="date"
              value={to}
              min={from || `${year}-01-01`}
              max={`${year}-12-31`}
              onChange={(e) => onPick("to", e.target.value)}
              className="min-h-11 rounded-lg border border-border bg-card px-3 text-base"
            />
          </label>
          {filtering && (
            <button
              type="button"
              onClick={() => {
                setFrom("");
                setTo("");
              }}
              className="btn btn-secondary min-h-11 text-sm"
            >
              {t.clear}
            </button>
          )}
        </div>
        <p aria-live="polite" className="mt-3 text-sm text-muted">
          {filtering ? (shown.length ? t.count(shown.length) : t.none) : ""}
        </p>
      </section>

      {months.map((m) => (
        <section key={m.key} className="mt-10" aria-labelledby={`m-${m.key}`}>
          <h2 id={`m-${m.key}`} className="text-[1.5rem]">
            {m.label}
          </h2>
          <ul className="mt-4 grid gap-4">
            {m.items.map((item) => (
              <li key={item.id} id={item.id} className="card scroll-mt-24 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-ink">
                    <IconCalendar className="h-4 w-4" />
                    <time dateTime={item.start}>{item.dateLabel}</time>
                  </span>
                  <span className={`chip ${CROWD_STYLE[item.crowd]}`}>{t.crowd[item.crowd]}</span>
                  {item.expected && <span className="chip bg-soft text-muted">{t.expected}</span>}
                </div>
                <h3 className="mt-2 text-[1.3rem] leading-snug">
                  {item.guideHref ? (
                    <Link href={item.guideHref} className="hover:text-gold-ink">
                      {item.name}
                    </Link>
                  ) : (
                    item.name
                  )}
                </h3>
                <p className="mt-2 max-w-[68ch]">{item.what}</p>
                <dl className="mt-3 grid max-w-[68ch] gap-2 text-[0.95rem]">
                  <div>
                    <dt className="inline font-semibold">{t.where}: </dt>
                    <dd className="inline text-muted">{item.where}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold">{t.plan}: </dt>
                    <dd className="inline text-muted">{item.plan}</dd>
                  </div>
                </dl>
                {item.source && (
                  <p className="mt-2 text-xs text-muted">
                    {t.source}:{" "}
                    <a href={item.source.url} target="_blank" rel="noopener nofollow" className="underline">
                      {item.source.label}
                    </a>
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a href={item.icsHref} download onClick={() => track("calendar_add", { festival: item.id, via: "ics", lang })} className="btn btn-secondary min-h-11 text-sm">
                    <IconCalendar className="h-4 w-4" />
                    {t.add}
                  </a>
                  <a
                    href={item.googleHref}
                    target="_blank"
                    rel="noopener nofollow"
                    onClick={() => track("calendar_add", { festival: item.id, via: "google", lang })}
                    className="text-sm underline"
                  >
                    {t.google}
                  </a>
                  {item.guideHref && (
                    <Link href={item.guideHref} className="link text-sm">
                      {t.guide}
                    </Link>
                  )}
                  {!item.guideHref && item.placeHref && (
                    <Link href={item.placeHref} className="link text-sm">
                      {t.place}
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
