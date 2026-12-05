import { MatchEntryBadge } from "@/components/MatchEntry";
import Link from "next/link";
import { getFaqs, getMatches, getStadium } from "@/lib/data/content";
import { pageMeta } from "@/lib/seo/meta";
import { sportsEventJsonLd , webPageJsonLd } from "@/lib/seo/jsonld";
import { formatDate, formatDateRange } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { AlertCta } from "@/components/AlertCta";
import { Breadcrumbs, Container, FaqList, PageIntro, SectionHeading } from "@/components/ui";
import { StadiumNext } from "@/components/StadiumNext";

/** The one-line answer to "when is the match", used in the Google description and at the top of the page. */
function answer() {
  const matches = getMatches();
  const next = matches.find((m) => m.status === "announced");
  if (next) return `${next.title}: ${next.date ? formatDateRange(next.date, next.endDate) : "date to be confirmed"}.`;
  const last = matches.filter((m) => m.status === "completed" && m.date).at(-1);
  return `No upcoming match is announced yet.${last ? ` Last match: ${last.title}, ${formatDateRange(last.date!, last.endDate)}.` : ""}`;
}

export const generateMetadata = () =>
  pageMeta({
    title: "Varanasi Cricket Stadium match schedule – announced fixtures",
    description: `Varanasi cricket stadium match schedule. ${answer()} Only fixtures announced by BCCI or UPCA; rumours stay off this page.`,
    path: "/stadium/matches/",
    hindiPath: "/hi/stadium/matches/",
  });

export default function MatchesPage() {
  const matches = getMatches();
  const upcoming = matches.filter((m) => m.status === "announced");
  const past = matches.filter((m) => m.status === "completed");
  // Questions that stop being true the day a fixture is announced live in matches-none.en.json.
  const faqs = [...(upcoming.length ? [] : getFaqs("matches-none.en")), ...getFaqs("matches.en")];

  return (
    <Container>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Stadium", path: "/stadium/" },
          { name: "Matches", path: "/stadium/matches/" },
        ]}
      />
      <PageIntro
        title="Varanasi cricket stadium match schedule"
        lead={
          upcoming.length
            ? answer() + " These are the matches BCCI or UPCA have officially announced for the Varanasi stadium. News reports and rumours stay off this page."
            : "No match at the Varanasi stadium has been officially announced yet. We list a match here only once BCCI or UPCA confirms it; news reports and rumours stay off this page."
        }
      />

      {upcoming.length === 0 ? (
        <div className="bg-soft p-6">
          <p className="font-bold text-[1.75rem]">No match announced yet</p>
          <p className="mt-2 max-w-[60ch] text-muted">
            Nothing is officially scheduled at this ground right now. We&apos;ll add a match here the day BCCI or UPCA
            publishes one.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {upcoming.map((m) => (
            <li key={m.id} className="grid gap-2 py-5 sm:grid-cols-[10rem_1fr]">
              <p className="font-bold text-[1.75rem]">{m.date ? formatDateRange(m.date, m.endDate) : "Date TBC"}</p>
              <div>
                <h2 className="text-[1.55rem]">
                    <Link href={`/stadium/matches/${m.slug}/`} className="hover:underline">
                      {m.title}
                    </Link>
                  </h2>
                <p className="text-muted">{m.competition}</p>
                <p className="my-1.5">
                  <MatchEntryBadge match={m} />
                </p>
                <a href={m.officialSourceUrl} target="_blank" rel="noopener nofollow" className="text-sm underline">
                  Official announcement
                </a>
              </div>
              <JsonLd data={sportsEventJsonLd(m)} />
            </li>
          ))}
        </ul>
      )}

      {past.length > 0 && (
        <section className="mt-12">
          <h2 className="text-[1.75rem]">Played here</h2>
          <ul className="mt-4 space-y-2">
            {past.map((m) => (
              <li key={m.id}>
                {m.date && formatDate(m.date)} — {m.title}
              </li>
            ))}
          </ul>
        </section>
      )}

      <StadiumNext current="matches" />

      {faqs.length > 0 && (
        <section className="mt-12" aria-labelledby="faq">
          <SectionHeading id="faq">Match schedule questions</SectionHeading>
          <FaqList faqs={faqs} checked={getStadium().lastChecked} />
        </section>
      )}

      <div className="mt-14">
        <AlertCta from="matches" />
      </div>
      <JsonLd data={webPageJsonLd("/stadium/matches/", getStadium().lastChecked, "en-IN")} />
    </Container>
  );
}
