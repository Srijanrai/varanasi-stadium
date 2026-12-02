import { getMatches, getNextMatch, getPosts, getSiteImages } from "@/lib/data/content";
import { getListing, getListings, getLiveCategories } from "@/lib/data/listings";
import { formatDate } from "@/lib/format";
import { SectionHeading } from "./ui";
import { TrackedNavLink } from "./TrackedNavLink";
import { QuickPoll } from "./QuickPoll";
import { Photo } from "./Photo";
import Link from "next/link";
import type { Photo as PhotoT } from "@/lib/schema/listing";
import { IconCalendar, IconChevron, IconClock, IconCrane, IconPin, IconRoute, IconStadium, IconTemple, IconTicket, IconWaves } from "./icons";

type Icon = (p: { className?: string }) => React.ReactElement;
type Card = { href: string; title: string; body: string; Icon: Icon; english?: boolean; photo?: PhotoT };
export type StadiumPage = "stadium" | "matches" | "match" | "tickets" | "how-to-reach" | "updates" | "facilities" | "wpl";

/**
 * Shown on every stadium page after the main answer, so no stadium page is a dead end:
 * 1. the other stadium pages, and 2. what else a match visitor can do in Varanasi.
 * Cards only appear for pages that exist in this build.
 */
export function StadiumNext({ current, lang = "en" }: { current: StadiumPage; lang?: "en" | "hi" }) {
  const hi = lang === "hi";
  const from = `${hi ? "hi-" : ""}${current}`;
  const match = getNextMatch() ?? getMatches().filter((m) => m.status === "completed").at(-1);
  const festival = getPosts("festivals").find((p) => p.event && (p.event.endDate ?? p.event.startDate) >= new Date().toISOString().slice(0, 10));
  const aarti = getPosts("guides").find((p) => p.slug === "ganga-aarti-varanasi-timings");
  const live = new Set(getLiveCategories().map((c) => c.type));
  const s = hi ? "/hi/stadium" : "/stadium";

  const stadiumCards: (Card & { key: StadiumPage })[] = [
    ...(match
      ? [{ key: "match" as const, href: `${s}/matches/${match.slug}/`, title: hi ? "मैच की जानकारी" : "Match details", body: hi ? (match.titleHi ?? match.title) : match.title, Icon: IconCalendar }]
      : [{ key: "matches" as const, href: `${s}/matches/`, title: hi ? "मैच कब है" : "Match schedule", body: hi ? "सिर्फ़ आधिकारिक रूप से घोषित मैच" : "Only officially announced fixtures", Icon: IconCalendar }]),
    { key: "tickets", href: `${s}/tickets/`, title: hi ? "टिकट" : "Tickets", body: hi ? "बिक्री की स्थिति और धोखे से बचाव" : "Sale status and how to avoid scams", Icon: IconTicket },
    { key: "how-to-reach", href: `${s}/how-to-reach/`, title: hi ? "स्टेडियम कैसे पहुँचें" : "How to reach", body: hi ? "रास्ते, दूरी और निकलने का समय" : "Routes, distances and when to leave", Icon: IconRoute },
    { key: "facilities", href: "/stadium/seating-gates-parking/", title: hi ? "सीटें, गेट और पार्किंग" : "Seating, gates & parking", body: hi ? "क्या पता है, क्या अभी घोषित नहीं" : "What's known and what isn't announced", Icon: IconPin, english: hi },
    { key: "stadium", href: `${s}/`, title: hi ? "स्टेडियम की स्थिति" : "Stadium status", body: hi ? "निर्माण, पहला मैच, सीटें" : "Construction, first match, seating", Icon: IconStadium },
    { key: "updates", href: "/stadium/construction-updates/", title: hi ? "ताज़ा अपडेट" : "Latest updates", body: hi ? "तारीख़ और स्रोत के साथ" : "Dated, each with its source", Icon: IconCrane, english: hi },
  ];
  const next = stadiumCards.filter((c) => c.key !== current).slice(0, 4);

  const kv = getListing("temple", "kashi-vishwanath");
  const trip: Card[] = [
    ...(kv
      ? [{ photo: kv.photos[0], href: hi ? "/hi/temples/kashi-vishwanath/" : "/temples/kashi-vishwanath/", title: hi ? "काशी विश्वनाथ दर्शन" : "Kashi Vishwanath darshan", body: hi ? "समय, आरती और पहुँचने का तरीका" : "Timings, aarti and how to get in", Icon: IconTemple }]
      : []),
    ...(aarti
      ? [{ photo: aarti.photos[0] ?? getSiteImages().aarti, href: `/guides/${aarti.slug}/`, title: hi ? "शाम की गंगा आरती" : "Evening Ganga aarti", body: hi ? "समय, घाट और कहाँ खड़े हों" : "Timings, which ghat, where to stand", Icon: IconClock, english: hi }]
      : []),
    ...(live.has("ghat")
      ? [{ photo: getListing("ghat", "assi-ghat")?.photos[0] ?? getListings("ghat")[0]?.photos[0], href: "/ghats/", title: hi ? "घाट" : "Ghats to visit", body: hi ? "नाव, सुबह और शाम" : "Boats, sunrise and evenings on the river", Icon: IconWaves, english: hi }]
      : []),
    ...(festival?.event
      ? [{ photo: festival.photos[0], href: `/festivals/${festival.slug}/`, title: festival.event.name, body: `${hi ? "अगली तारीख़" : "Next date"}: ${formatDate(festival.event.startDate, hi ? "hi-IN" : "en-IN")}`, Icon: IconCalendar, english: hi }]
      : getListings().length
        ? [{ href: "/areas/", title: hi ? "कहाँ रुकें" : "Where to stay", body: hi ? "इलाक़े और आसपास क्या है" : "Areas of the city and what's nearby", Icon: IconPin, english: hi }]
        : []),
  ];

  const card = (c: Card, group: "stadium" | "trip") => (
    <li key={c.href}>
      <TrackedNavLink
        href={c.href}
        hrefLang={c.english ? "en" : undefined}
        event="discover_click"
        params={{ from, to: c.href, group }}
        className="card group flex h-full items-center gap-3.5 p-4 transition-transform hover:-translate-y-0.5"
      >
        <span className="icon-tile h-11 w-11 shrink-0">
          <c.Icon className="h-6 w-6" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-semibold leading-snug group-hover:text-gold-ink">{c.title}</span>
          <span className="mt-0.5 text-sm text-muted">{c.body}</span>
        </span>
        <IconChevron className="h-4 w-4 shrink-0 text-muted" />
      </TrackedNavLink>
    </li>
  );

  const photoCard = (c: Card) => (
    <li key={c.href}>
      <TrackedNavLink
        href={c.href}
        hrefLang={c.english ? "en" : undefined}
        event="discover_click"
        params={{ from, to: c.href, group: "trip" }}
        className="card group flex h-full flex-col overflow-hidden transition-transform hover:-translate-y-0.5"
      >
        <Photo photo={c.photo} aspect="aspect-[16/10]" sizes="(min-width:640px) 50vw, 50vw" kind="temple" label={c.title} />
        <span className="flex flex-1 flex-col p-3 sm:p-4">
          <span className="font-semibold leading-snug group-hover:text-gold-ink">{c.title}</span>
          <span className="mt-0.5 text-sm text-muted">{c.body}</span>
        </span>
      </TrackedNavLink>
    </li>
  );

  return (
    <div className="mt-12 space-y-10">
      <section>
        <SectionHeading>{hi ? "आगे देखें" : "Next"}</SectionHeading>
        <ul className="grid gap-3 sm:grid-cols-2">{next.map((c) => card(c, "stadium"))}</ul>
      </section>
      <QuickPoll page={from} lang={lang} matchHref={match ? `${s}/matches/${match.slug}/` : `${s}/matches/`} hasGhats={live.has("ghat")} />
      {trip.length > 0 && (
        <section>
          <SectionHeading sub={hi ? "मैच के साथ काशी भी घूम लीजिए।" : "Make a trip of it: darshan, the river and where to go around the match."}>
            {hi ? "मैच देखने वाराणसी आ रहे हैं?" : "Coming to Varanasi for the match?"}
          </SectionHeading>
          <ul className="grid grid-cols-2 gap-3">{trip.map((c) => (c.photo ? photoCard(c) : card(c, "trip")))}</ul>
          <p className="mt-2 text-xs text-muted">
            <Link href="/credits/" className="underline underline-offset-2">
              {hi ? "फ़ोटो क्रेडिट" : "Photo credits"}
            </Link>
          </p>
        </section>
      )}
    </div>
  );
}
