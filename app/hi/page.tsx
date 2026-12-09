import Link from "next/link";
import { getHindiPost, getMatches, getNextMatch, getPosts, getSiteImages, getStadium } from "@/lib/data/content";
import { getListing, getLiveCategories } from "@/lib/data/listings";
import { pageMeta } from "@/lib/seo/meta";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { LANDMARKS, roadKmEstimate } from "@/lib/geo";
import { formatDate, formatDateRange } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { StatusBoard } from "@/components/StatusBoard";
import { InfoCard } from "@/components/InfoCard";
import { AlertCta } from "@/components/AlertCta";
import { TodayInVaranasi } from "@/components/TodayInVaranasi";
import { Photo, PhotoCredit } from "@/components/Photo";
import { StadiumImage } from "@/components/StadiumImage";
import { Container, SectionHeading } from "@/components/ui";
import { IconBed, IconCalendar, IconChevron, IconClock, IconPin, IconRoute, IconStadium, IconTemple, IconTicket, IconWaves } from "@/components/icons";

export const metadata = pageMeta({
  title: "वाराणसी स्टेडियम गाइड – क्रिकेट स्टेडियम, मैच, टिकट और काशी यात्रा",
  description:
    "वाराणसी (गंजारी) क्रिकेट स्टेडियम की हिंदी गाइड: मैच कब है, टिकट की स्थिति, स्टेडियम कैसे पहुँचें, और मैच के साथ काशी विश्वनाथ दर्शन व गंगा आरती की जानकारी।",
  path: "/hi/",
  englishPath: "/",
});

// Hindi home page. Sections whose pages exist only in English are linked and marked "अंग्रेज़ी में".
export default function HindiHomePage() {
  const stadium = getStadium();
  const images = getSiteImages();
  const nextMatch = getNextMatch();
  const firstEver = !getMatches().some((m) => m.status === "completed");
  const latest = [...stadium.updates].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const canttKm = Math.round(roadKmEstimate(LANDMARKS.cantt.geo, LANDMARKS.stadium.geo));
  const live = new Set(getLiveCategories().map((c) => c.type));
  const aarti = getPosts("guides").some((p) => p.slug === "ganga-aarti-varanasi-timings");
  const closed = nextMatch?.entry === "closed-door";

  const stadiumLinks = [
    { href: "/hi/stadium/", title: "स्टेडियम", body: "स्थिति, सीटें और ज़रूरी जानकारी", Icon: IconStadium },
    { href: nextMatch ? `/hi/stadium/matches/${nextMatch.slug}/` : "/hi/stadium/matches/", title: "मैच", body: nextMatch ? (nextMatch.titleHi ?? nextMatch.title) : "सिर्फ़ आधिकारिक रूप से घोषित मैच", Icon: IconCalendar },
    { href: "/hi/stadium/tickets/", title: "टिकट", body: "बिक्री की स्थिति और धोखे से बचाव", Icon: IconTicket },
    { href: "/hi/stadium/how-to-reach/", title: "कैसे पहुँचें", body: "रास्ते, दूरी और निकलने का समय", Icon: IconRoute },
  ];
  const kashiLinks = [
    ...(getListing("temple", "kashi-vishwanath") ? [{ href: "/hi/temples/kashi-vishwanath/", title: "काशी विश्वनाथ दर्शन", body: "समय, आरती और पहुँचने का तरीका", Icon: IconTemple, en: false }] : []),
    ...(aarti ? [{ href: "/guides/ganga-aarti-varanasi-timings/", title: "शाम की गंगा आरती", body: "समय, घाट और कहाँ खड़े हों", Icon: IconClock, en: true }] : []),
    ...(live.has("ghat") ? [{ href: "/ghats/", title: "घाट", body: "नाव, सुबह और शाम", Icon: IconWaves, en: true }] : []),
    ...(live.has("temple") ? [{ href: "/temples/", title: "मंदिर", body: "दर्शन का समय और रास्ता", Icon: IconTemple, en: true }] : []),
    ...(live.has("hotel") ? [{ href: "/hotels/", title: "कहाँ रुकें", body: "स्टेडियम और घाटों के पास होटल", Icon: IconBed, en: true }] : []),
    ...(getPosts("festivals").length ? [{ href: "/festivals/", title: "त्योहार", body: "तारीख़ें और क्या उम्मीद करें", Icon: IconCalendar, en: true }] : []),
  ];

  const linkCard = (c: { href: string; title: string; body: string; Icon: (p: { className?: string }) => React.ReactElement; en?: boolean }) => (
    <li key={c.href}>
      <Link href={c.href} hrefLang={c.en ? "en" : undefined} className="card group flex h-full items-center gap-3.5 p-4 transition-transform hover:-translate-y-0.5">
        <span className="icon-tile h-11 w-11 shrink-0">
          <c.Icon className="h-6 w-6" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="font-semibold leading-snug group-hover:text-gold-ink">{c.title}</span>
          <span className="mt-0.5 text-sm text-muted">
            {c.body}
            {c.en ? " (अंग्रेज़ी में)" : ""}
          </span>
        </span>
        <IconChevron className="h-4 w-4 shrink-0 text-muted" />
      </Link>
    </li>
  );

  return (
    <div lang="hi">
      <section className="relative">
        <Photo photo={images.hero} aspect="aspect-[3/4] sm:aspect-[21/8]" sizes="100vw" priority imgClassName="object-[50%_15%] [filter:saturate(1.1)_contrast(1.03)]">
          <div className="absolute inset-0 bg-gradient-to-bl from-[#ff8a1f]/35 via-transparent to-transparent mix-blend-soft-light" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#021e3a]/90 via-[#021e3a]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#021e3a] from-15% via-[#021e3a]/55 via-45% to-transparent sm:from-[#021e3a]/30 sm:from-0% sm:via-transparent" />
          <div className="absolute inset-x-0 bottom-0 sm:inset-y-0 sm:flex sm:items-center">
            <div className="mx-auto w-full max-w-6xl px-5 pb-10 text-white sm:px-6 sm:pb-6">
              <p className="text-xs font-semibold text-gold">गंजारी, वाराणसी</p>
              {nextMatch?.date ? (
                <h1 className="mt-3 max-w-[16ch] text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.3]">
                  {firstEver ? "वाराणसी स्टेडियम का पहला मैच:" : "वाराणसी स्टेडियम का अगला मैच:"}{" "}
                  <span className="text-gold">{formatDateRange(nextMatch.date, nextMatch.endDate, "hi-IN").replace(/ \d{4}$/, "")}</span>
                </h1>
              ) : (
                <h1 className="mt-3 max-w-[16ch] text-[clamp(2rem,4.8vw,3.4rem)] leading-[1.3]">
                  <span className="text-gold">काशी</span> में क्रिकेट का नया घर
                </h1>
              )}
              <p className="mt-4 max-w-[44ch] text-[0.98rem] leading-relaxed text-white/85 sm:text-[1.05rem]">
                {nextMatch
                  ? `${nextMatch.titleHi ?? nextMatch.title}${closed ? "। ख़बरों के मुताबिक़ मैच बंद दरवाज़ों में है।" : "।"} साथ में: स्टेडियम कैसे पहुँचें, टिकट की स्थिति और काशी दर्शन।`
                  : "स्टेडियम कैसे पहुँचें, टिकट की स्थिति, और मैच के साथ काशी दर्शन की पूरी जानकारी।"}
              </p>
              <div className="mt-6 flex gap-2.5 sm:gap-3">
                <Link href={nextMatch ? `/hi/stadium/matches/${nextMatch.slug}/` : "/hi/stadium/how-to-reach/"} className="btn btn-gold !min-h-10 !px-3.5 text-[0.85rem] whitespace-nowrap sm:!min-h-12 sm:!px-5 sm:text-[0.95rem]">
                  {nextMatch ? "मैच की जानकारी" : "स्टेडियम कैसे पहुँचें"} <IconChevron className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
          <PhotoCredit photo={images.hero} className="absolute top-3 right-4 hidden text-right text-white/70 sm:block [&_a]:text-white/80" />
        </Photo>
        <Container>
          <PhotoCredit photo={images.hero} className="mt-1.5 text-right sm:hidden" />
        </Container>
      </section>

      <Container className="mt-8">
        <SectionHeading sub="स्टेडियम के बारे में सबसे ज़्यादा पूछे जाने वाले सवाल।">स्टेडियम गाइड</SectionHeading>
        <ul className="grid gap-3 sm:grid-cols-2">{stadiumLinks.map(linkCard)}</ul>
      </Container>

      <Container className="mt-10">
        <TodayInVaranasi
          lang="hi"
          buildDate={new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" })}
          matches={getMatches()
            .filter((m) => m.date && m.status !== "tentative")
            .map((m) => ({ title: m.titleHi ?? m.title, href: `/hi/stadium/matches/${m.slug}/`, start: m.date!.slice(0, 10), end: m.endDate ?? m.date!.slice(0, 10), entry: m.entry }))}
          festivals={getPosts("festivals")
            .filter((p) => p.event)
            .map((p) => ({ name: p.event!.nameHi ?? p.event!.name.replace(/ in Varanasi$/, ""), href: getHindiPost("festivals", p.slug) ? `/hi/festivals/${p.slug}/` : `/festivals/${p.slug}/`, start: p.event!.startDate, end: p.event!.endDate ?? p.event!.startDate }))}
          aartiHref={aarti ? "/guides/ganga-aarti-varanasi-timings/" : null}
        />
      </Container>

      <Container className="mt-10">
        <SectionHeading sub="कुछ भी आधिकारिक बदलते ही हम इसे उसी दिन अपडेट करते हैं।" action={{ href: "/hi/stadium/", label: "पूरी स्टेडियम गाइड" }}>
          अभी की स्थिति
        </SectionHeading>
        {images.stadium && (
          <Link href="/hi/stadium/" className="group mb-4 block">
            <StadiumImage desktop={images.stadium} mobile={images.stadiumMobile} label="प्रस्तावित डिज़ाइन" className="rounded-[20px]">
              <div className="absolute inset-0 bg-gradient-to-r from-[#021e3a]/85 via-[#021e3a]/35 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex max-w-md flex-col justify-end p-5 text-white sm:justify-center sm:p-8">
                <p className="text-xs font-semibold text-gold">गंजारी, राजातालाब</p>
                <h3 className="mt-1 text-[clamp(1.2rem,3.4vw,1.8rem)] font-extrabold leading-snug">वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम</h3>
                <p className="mt-1 text-sm text-white/80">लगभग 30,000 सीटें। पहला मैच 3–6 दिसंबर 2026 को हुआ।</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                  पूरी स्टेडियम गाइड <IconChevron className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </StadiumImage>
          </Link>
        )}
        <StatusBoard stadium={stadium} nextMatch={nextMatch} lang="hi" />
      </Container>

      <Container className="mt-10">
        <SectionHeading sub="हर अपडेट तारीख़ और स्रोत के साथ। पूरी जानकारी अंग्रेज़ी में है।" action={{ href: "/stadium/construction-updates/", label: "सभी अपडेट" }}>
          ताज़ा अपडेट
        </SectionHeading>
        <ul className="card divide-y divide-border px-4 sm:px-5">
          {latest.map((u) => (
            <li key={u.date + u.title}>
              <Link href="/stadium/construction-updates/" hrefLang="en" className="group grid gap-0.5 py-3.5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                <time dateTime={u.date} className="text-sm text-muted">
                  {formatDate(u.date, "hi-IN")}
                </time>
                <span className="font-semibold group-hover:text-gold-ink" lang={u.titleHi ? undefined : "en"}>
                  {u.titleHi ?? u.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="mt-10">
        <SectionHeading sub="निकलने से पहले ये तीन बातें जान लीजिए।">जाने से पहले</SectionHeading>
        <div className="rail -mx-4 px-4 sm:mx-0 sm:grid-flow-row sm:grid-cols-3 sm:px-0 sm:[grid-auto-columns:auto]">
          <InfoCard Icon={IconPin} title="स्टेडियम शहर से बाहर है" body={`गंजारी कैंट स्टेशन से लगभग ${canttKm} किमी दूर है। घाटों से पैदल नहीं, गाड़ी से जाने का प्लान बनाइए।`} href="/hi/stadium/how-to-reach/" cta="रास्ते देखें" />
          <InfoCard
            Icon={IconTicket}
            title="कोई टिकट बिक्री पर नहीं"
            body={
              closed
                ? "ख़बरों के मुताबिक़ पहला मैच (3–6 दिसंबर, अंडर-19) बंद दरवाज़ों में है। जो भी अभी इस स्टेडियम के टिकट बेच रहा है, वह धोखा कर रहा है।"
                : "किसी टिकट बिक्री का ऐलान नहीं हुआ है। जो भी अभी इस स्टेडियम के टिकट बेच रहा है, वह धोखा कर रहा है।"
            }
            href="/hi/stadium/tickets/"
            cta="टिकट की स्थिति"
          />
          <InfoCard Icon={IconRoute} tint="bg-orange-tint" title="रोपवे स्टेडियम नहीं जाता" body="रोपवे शुरू होने पर शहर के अंदर कैंट से गोदौलिया तक चलेगा। घाटों के लिए काम का है, स्टेडियम के लिए नहीं।" href="/hi/stadium/how-to-reach/" cta="जाने के दूसरे तरीक़े" />
        </div>
      </Container>

      {kashiLinks.length > 0 && (
        <Container className="mt-10">
          <SectionHeading sub="मैच के साथ काशी भी घूम लीजिए।">काशी घूमना</SectionHeading>
          <ul className="grid gap-3 sm:grid-cols-2">{kashiLinks.map(linkCard)}</ul>
        </Container>
      )}

      <Container className="mt-10">
        <AlertCta from="hi-home-bottom" lang="hi" />
      </Container>
      <JsonLd data={webPageJsonLd("/hi/", stadium.lastChecked, "hi-IN")} />
    </div>
  );
}
