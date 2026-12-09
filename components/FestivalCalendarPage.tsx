import Link from "next/link";
import { CALENDAR_PATH, CALENDAR_PATH_HI, getFestivalCalendar, googleCalendarHref, type CalendarEvent } from "@/lib/data/calendar";
import { getHindiPost, getPosts } from "@/lib/data/content";
import { HINDI_LISTING_PAIRS } from "@/lib/hindi";
import { formatDate } from "@/lib/format";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { AlertCta } from "./AlertCta";
import { FestivalCalendar, type CalendarItem } from "./FestivalCalendar";
import { JsonLd } from "./JsonLd";
import { ShareWhatsApp } from "./ShareWhatsApp";
import { Breadcrumbs, Container, FaqList, PageIntro, SectionHeading } from "./ui";

type Lang = "en" | "hi";

const longDate = (day: string, lang: Lang) =>
  new Date(`${day}T12:00:00+05:30`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

const noon = (day: string) => new Date(`${day}T12:00:00+05:30`);
/** "Fri, 15 Jan" or "21 – 22 Mar" or "19 Jul – 17 Aug". */
function dateLabel(start: string, end: string, lang: Lang) {
  const locale = lang === "hi" ? "hi-IN" : "en-IN";
  const opts = { timeZone: "Asia/Kolkata" } as const;
  if (end === start) return noon(start).toLocaleDateString(locale, { ...opts, weekday: "short", day: "numeric", month: "short" });
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  const first = noon(start).toLocaleDateString(locale, sameMonth ? { ...opts, day: "numeric" } : { ...opts, day: "numeric", month: "short" });
  return `${first} – ${noon(end).toLocaleDateString(locale, { ...opts, day: "numeric", month: "short" })}`;
}

/** Where a festival's full guide lives in this language, if we have written one. */
function guideHref(e: CalendarEvent, lang: Lang) {
  if (!e.guide || !getPosts("festivals").some((p) => p.slug === e.guide && p.status === "published")) return undefined;
  return lang === "hi" && getHindiPost("festivals", e.guide) ? `/hi/festivals/${e.guide}/` : `/festivals/${e.guide}/`;
}

/** Festivals as the client component and the home-page "today" box need them. */
export function calendarItems(lang: Lang): CalendarItem[] {
  return getFestivalCalendar().events.map((e) => ({
    id: e.id,
    name: lang === "hi" ? e.nameHi : e.name,
    start: e.start,
    end: e.end ?? e.start,
    dateLabel: dateLabel(e.start, e.end ?? e.start, lang),
    monthLabel: noon(e.start).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { month: "long", year: "numeric", timeZone: "Asia/Kolkata" }),
    expected: e.expected,
    where: lang === "hi" ? e.whereHi : e.where,
    what: lang === "hi" ? e.whatHi : e.what,
    crowd: e.crowd,
    plan: lang === "hi" ? e.planHi : e.plan,
    guideHref: guideHref(e, lang),
    placeHref: e.place ? (lang === "hi" ? (HINDI_LISTING_PAIRS[e.place] ?? e.place) : e.place) : undefined,
    source: e.source,
    icsHref: `${CALENDAR_PATH}${e.id}.ics`,
    googleHref: googleCalendarHref(e),
  }));
}

/** The "next festival" line on the home pages. Month-long observances are left out: they would read as "today" for weeks. */
export function todayFestivals(lang: Lang) {
  const page = lang === "hi" ? CALENDAR_PATH_HI : CALENDAR_PATH;
  return calendarItems(lang)
    .filter((i) => Date.parse(i.end) - Date.parse(i.start) <= 10 * 864e5)
    .map((i) => ({ name: i.name, href: i.guideHref ?? `${page}#${i.id}`, start: i.start, end: i.end }));
}

export function calendarFaqs(lang: Lang) {
  const cal = getFestivalCalendar();
  const by = (id: string) => cal.events.find((e) => e.id === id);
  const dev = by("dev-deepawali");
  const shiv = by("mahashivratri");
  const holi = by("holi");
  const sawan = by("sawan");
  const busiest = cal.events.filter((e) => e.crowd === "very-high");
  if (lang === "hi")
    return [
      ...(dev ? [{ q: `देव दीपावली ${cal.year} कब है?`, a: `कार्तिक पूर्णिमा ${longDate(dev.start, "hi")} को है, इसलिए वाराणसी में देव दीपावली उसी शाम होने की उम्मीद है। आयोजन की तारीख़ की पुष्टि शहर प्रशासन पास आने पर करता है।` }] : []),
      ...(shiv ? [{ q: `महाशिवरात्रि ${cal.year} कब है?`, a: `${longDate(shiv.start, "hi")} को। काशी विश्वनाथ में यह साल की सबसे बड़ी रात होती है।` }] : []),
      ...(holi ? [{ q: `वाराणसी में होली ${cal.year} कब है?`, a: `होलिका दहन ${longDate(holi.start, "hi")} की शाम को है और रंग वाली होली ${longDate(holi.end ?? holi.start, "hi")} को। काशी में होली रंगभरी एकादशी से शुरू मानी जाती है।` }] : []),
      ...(sawan ? [{ q: `सावन ${cal.year} कब से कब तक है?`, a: `${longDate(sawan.start, "hi")} से ${longDate(sawan.end ?? sawan.start, "hi")} तक। ${sawan.whatHi}` }] : []),
      { q: "वाराणसी में सबसे ज़्यादा भीड़ कब रहती है?", a: `हमारे अनुमान से ${busiest.map((e) => e.nameHi).join(", ")} के दौरान। इन दिनों कमरा पहले बुक कीजिए और पैदल चलने का प्लान रखिए।` },
      { q: "ये तारीख़ें कहाँ से ली गई हैं?", a: "तारीख़ें वाराणसी के लिए Drik Panchang के पंचांग से हैं। भीड़ का स्तर पिछले सालों के आधार पर हमारा अनुमान है, कोई आधिकारिक आँकड़ा नहीं।" },
    ];
  return [
    ...(dev ? [{ q: `When is Dev Deepawali ${cal.year} in Varanasi?`, a: `Kartik Purnima falls on ${longDate(dev.start, "en")}, so Dev Deepawali is expected that evening. The city confirms the celebration date closer to the time.` }] : []),
    ...(shiv ? [{ q: `When is Mahashivratri ${cal.year}?`, a: `On ${longDate(shiv.start, "en")}. It is the biggest night of the year at Kashi Vishwanath.` }] : []),
    ...(holi ? [{ q: `When is Holi ${cal.year} in Varanasi?`, a: `Holika Dahan is on the evening of ${longDate(holi.start, "en")} and Holi with colours is on ${longDate(holi.end ?? holi.start, "en")}. In Kashi, Holi is said to begin on Rangbhari Ekadashi.` }] : []),
    ...(sawan ? [{ q: `When is Sawan ${cal.year}?`, a: `From ${longDate(sawan.start, "en")} to ${longDate(sawan.end ?? sawan.start, "en")}. ${sawan.what}` }] : []),
    { q: "When is Varanasi most crowded?", a: `By our estimate, during ${busiest.map((e) => e.name).join(", ")}. Book rooms early for these dates and plan to walk.` },
    { q: "Where do these dates come from?", a: "The dates are from Drik Panchang's almanac calculated for Varanasi. The crowd levels are our own estimate from past years, not an official figure." },
  ];
}

export function FestivalCalendarPage({ lang }: { lang: Lang }) {
  const hi = lang === "hi";
  const cal = getFestivalCalendar();
  const path = hi ? CALENDAR_PATH_HI : CALENDAR_PATH;
  const title = hi ? `वाराणसी के त्योहार ${cal.year}: पूरा कैलेंडर` : `Varanasi festival calendar ${cal.year}`;

  const body = (
    <Container>
      <Breadcrumbs
        items={
          hi
            ? [{ name: "होम", path: "/hi/" }, { name: `त्योहार ${cal.year}`, path }]
            : [{ name: "Home", path: "/" }, { name: "Festivals", path: "/festivals/" }, { name: `Calendar ${cal.year}`, path }]
        }
      />
      <PageIntro
        title={title}
        lead={
          hi
            ? `${cal.year} में वाराणसी के ${cal.events.length} बड़े त्योहार: तारीख़, जगह और कितनी भीड़ रहेगी। अपनी यात्रा की तारीख़ें डालिए और देखिए उन दिनों क्या है।`
            : `The ${cal.events.length} main festivals in Varanasi in ${cal.year}: the date, where it happens and how crowded the city gets. Enter your travel dates to see what falls during your visit.`
        }
      />

      <FestivalCalendar items={calendarItems(lang)} year={cal.year} lang={lang} />

      {cal.unscheduled.length > 0 && (
        <section className="mt-12">
          <SectionHeading sub={hi ? "इनकी तारीख़ें आयोजक पास आने पर बताते हैं। घोषणा होते ही हम ऊपर जोड़ देंगे।" : "Their dates are announced by the organisers nearer the time. We'll add them above once they are."}>
            {hi ? "जिनकी तारीख़ अभी तय नहीं" : "Dates not announced yet"}
          </SectionHeading>
          <ul className="max-w-[70ch] divide-y divide-border border-y border-border">
            {cal.unscheduled.map((u) => (
              <li key={u.name} className="py-3">
                <span className="font-semibold">{hi ? u.nameHi : u.name}</span>
                <span className="text-muted">: {hi ? u.noteHi : u.note}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-12">
        <SectionHeading>{hi ? "यह कैलेंडर कैसे बना" : "How this calendar is put together"}</SectionHeading>
        <div className="prose-local max-w-[68ch]">
          {hi ? (
            <>
              <p>
                तारीख़ें वाराणसी के लिए निकाले गए{" "}
                <a href={cal.dateSource.url} target="_blank" rel="noopener nofollow">
                  Drik Panchang के पंचांग
                </a>{" "}
                से हैं। त्योहार तिथि से तय होते हैं, इसलिए दूसरे शहर के कैलेंडर में कोई तारीख़ एक दिन आगे-पीछे दिख सकती है।
              </p>
              <p>
                भीड़ का स्तर पिछले सालों के आधार पर <strong>हमारा अनुमान</strong> है। सड़क बंदी, दर्शन के नियम और आयोजन का समय प्रशासन और मंदिर
                कुछ दिन पहले ही बताते हैं; जहाँ हमने पिछले साल की बात लिखी है, वहाँ स्रोत दिया है।
              </p>
              <p className="text-sm text-muted">आख़िरी बार जाँचा गया: {formatDate(cal.lastChecked, "hi-IN")}</p>
            </>
          ) : (
            <>
              <p>
                Dates come from{" "}
                <a href={cal.dateSource.url} target="_blank" rel="noopener nofollow">
                  Drik Panchang&apos;s almanac
                </a>{" "}
                calculated for Varanasi. Festivals follow the lunar day, so a calendar made for another city can show a date one day
                earlier or later.
              </p>
              <p>
                Crowd levels are <strong>our own estimate</strong> from past years. Road closures, darshan rules and event timings are
                announced by the administration and the temples only days before; where we mention what happened in a past year, the
                source is linked.
              </p>
              <p className="text-sm text-muted">Last checked: {formatDate(cal.lastChecked)}</p>
            </>
          )}
        </div>
      </section>

      <section className="mt-12" aria-labelledby="faq">
        <SectionHeading id="faq">{hi ? "आम सवाल" : "Common questions"}</SectionHeading>
        <FaqList faqs={calendarFaqs(lang)} />
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-4">
        <ShareWhatsApp text={title} label={hi ? "WhatsApp पर भेजें" : undefined} />
        <Link href={hi ? CALENDAR_PATH : CALENDAR_PATH_HI} className="text-sm underline" lang={hi ? "en" : "hi"}>
          {hi ? "Read this page in English" : "यह पेज हिंदी में पढ़ें"}
        </Link>
      </div>
      <div className="mt-14">
        <AlertCta from="festival-calendar" {...(hi ? { lang: "hi" as const } : {})} />
      </div>
      <JsonLd data={webPageJsonLd(path, cal.lastChecked, hi ? "hi-IN" : "en-IN")} />
    </Container>
  );
  return hi ? <div lang="hi">{body}</div> : body;
}
