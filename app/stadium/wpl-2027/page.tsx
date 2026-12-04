import Link from "next/link";
import { getNextMatch, getSiteImages, getStadium } from "@/lib/data/content";
import { Photo, PhotoCredit } from "@/components/Photo";
import { pageMeta } from "@/lib/seo/meta";
import { JsonLd } from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { formatDateRange } from "@/lib/format";
import { AlertCta } from "@/components/AlertCta";
import { StadiumNext } from "@/components/StadiumNext";
import { Breadcrumbs, Container, FaqList, PageIntro, QuickAnswers, SectionHeading, Sources } from "@/components/ui";

const PATH = "/stadium/wpl-2027/";

export const metadata = pageMeta({
  title: "WPL 2027 in Varanasi? No: matches are in Vadodara and Mumbai",
  description:
    "Will WPL 2027 be played at the Varanasi cricket stadium? No. BCCI's schedule puts all 22 matches in Vadodara and Mumbai. What was reported, what was announced, and what's next for Varanasi.",
  path: PATH,
  hindiPath: "/hi/stadium/wpl-2027/",
});

const SOURCES = {
  telangana: { label: "Telangana Today (PTI), 4 Nov 2026", url: "https://telanganatoday.com/bcci-announces-wpl-2027-schedule-vadodara-and-mumbai-to-host-22-matches" },
  bs: { label: "Business Standard, 5 Nov 2026", url: "https://www.business-standard.com/amp/cricket/news/wpl-2027-full-schedule-live-match-time-ist-venues-format-streaming-126110500523_1.html" },
  gulf: { label: "Gulf News, 16 Sep 2026", url: "https://gulfnews.com/sport/cricket/varanasi-stadium-reportedly-set-to-host-wpl-in-2027-eyes-future-ipl-matches-1.500676250" },
  crictracker: { label: "CricTracker, 16 Sep 2026", url: "https://www.crictracker.com/cricket-news/wpl-2027-auction-likely-on-october-29-in-kochi-brabourne-stadium-confirmed-as-venue-5875/" },
};

export default function Wpl2027Page() {
  const stadium = getStadium();
  const next = getNextMatch();
  const brabourne = getSiteImages().brabourne;
  const faqs = [
    { q: "Is WPL 2027 being played in Varanasi?", a: "No. BCCI's schedule, announced in early November 2026, puts all 22 matches in Vadodara and Mumbai. The Varanasi stadium is not a venue for WPL 2027." },
    { q: "Why did people expect WPL matches in Varanasi?", a: "In September 2026, reports said the WPL's governing council had discussed Varanasi as a possible venue alongside Mumbai and Vadodara, depending on whether the new stadium was ready in time. When the schedule came out, Varanasi was not on it." },
    { q: "Where and when is WPL 2027?", a: "14 January to 7 February 2027. Vadodara hosts the first 11 matches until 24 January; Mumbai's Brabourne Stadium hosts the rest from 26 January, including the playoffs and the final. Matches start at 7:30 pm." },
    { q: "Can I buy WPL tickets for Varanasi?", a: "No. There are no WPL matches in Varanasi in 2027, so any such ticket is fake. Don't pay, and report it at cybercrime.gov.in or call 1930." },
    { q: "Will IPL matches be played in Varanasi?", a: "Nothing has been announced. We list a match on this site only once BCCI or UPCA has published it." },
  ];

  return (
    <Container>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Stadium", path: "/stadium/" },
          { name: "WPL 2027", path: PATH },
        ]}
      />
      <PageIntro
        title="Is WPL 2027 coming to Varanasi?"
        lead="No. BCCI's schedule for the 2027 Women's Premier League lists only Vadodara and Mumbai. Varanasi's new stadium was discussed as a possible venue in September, but it is not on the final list."
      />

      <QuickAnswers
        title="The short answer"
        checked={stadium.lastChecked}
        items={[
          "WPL 2027 in Varanasi: no",
          "Venues: Vadodara (BCA Stadium, Kotambi) and Mumbai (Brabourne Stadium)",
          "Dates: 14 January to 7 February 2027, 22 matches",
          ...(next?.date ? [`Next match that is in Varanasi: ${next.title}, ${formatDateRange(next.date, next.endDate)}`] : []),
        ]}
      />

      <section className="mt-12 max-w-[70ch]">
        <SectionHeading>What BCCI announced</SectionHeading>
        <div className="prose-local">
          <p>
            In early November 2026, BCCI published the full WPL 2027 schedule and confirmed the venues. The tournament runs
            from 14 January to 7 February 2027, with Vadodara and Mumbai hosting 11 matches each.
          </p>
          <ul>
            <li>
              <strong>Vadodara:</strong> the first 11 matches, until 24 January, at the BCA Stadium in Kotambi.
            </li>
            <li>
              <strong>Mumbai:</strong> the remaining 11 matches from 26 January, at the Cricket Club of India&apos;s Brabourne
              Stadium, including the playoffs and the final on 7 February.
            </li>
          </ul>
          <p>Varanasi is not mentioned in the schedule.</p>
        </div>
        {brabourne && (
          <figure className="mt-5">
            <Photo photo={brabourne} aspect="aspect-[16/9]" sizes="(min-width:768px) 640px, 100vw" className="rounded-2xl" />
            <figcaption className="mt-1.5 text-sm text-muted">
              Brabourne Stadium, Mumbai, which hosts the second half of WPL 2027 and the final. An older photo, from 2008.
            </figcaption>
            <PhotoCredit photo={brabourne} />
          </figure>
        )}
        <div className="mt-3">
          <Sources sources={[SOURCES.telangana, SOURCES.bs]} />
        </div>
      </section>

      <section className="mt-12 max-w-[70ch]">
        <SectionHeading>What had been reported earlier</SectionHeading>
        <div className="prose-local">
          <p>
            In mid-September 2026, several outlets reported that the WPL&apos;s governing council had discussed Varanasi as a
            possible venue, alongside Mumbai and Vadodara. The reports said BCCI would first check whether the new stadium
            was ready, and that a new ground needs a few domestic matches before a major tournament.
          </p>
          <p>
            That is why you may still see &quot;WPL in Varanasi&quot; headlines and videos. They are from before the schedule was
            announced.
          </p>
        </div>
        <div className="mt-3">
          <Sources sources={[SOURCES.gulf, SOURCES.crictracker]} />
        </div>
      </section>

      <section className="mt-12 max-w-[70ch]">
        <SectionHeading>What&apos;s next for the Varanasi stadium</SectionHeading>
        <div className="prose-local">
          <p>
            {next ? (
              <>
                The first match BCCI has listed here is{" "}
                <Link href={`/stadium/matches/${next.slug}/`}>
                  {next.title}
                  {next.date ? `, ${formatDateRange(next.date, next.endDate)}` : ""}
                </Link>
                . It is a domestic match.
              </>
            ) : (
              <>
                Matches that BCCI or UPCA have listed for this ground are on our <Link href="/stadium/matches/">matches page</Link>.
              </>
            )}{" "}
            No IPL or international match has been announced for Varanasi. We add a match to the{" "}
            <Link href="/stadium/matches/">matches page</Link> only once it is official, so that is the place to check.
          </p>
        </div>
      </section>

      <StadiumNext current="wpl" />

      <section className="mt-12" aria-labelledby="faq">
        <SectionHeading id="faq">Questions about WPL and Varanasi</SectionHeading>
        <FaqList faqs={faqs} checked={stadium.lastChecked} />
      </section>

      <div className="mt-14">
        <AlertCta from="wpl-2027" />
      </div>
      <JsonLd data={webPageJsonLd(PATH, stadium.lastChecked, "en-IN")} />
    </Container>
  );
}
