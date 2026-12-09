import { MatchEntryBadge } from "@/components/MatchEntry";
import { StadiumImage } from "@/components/StadiumImage";
import { getSiteImages } from "@/lib/data/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMatch, getMatches, getRoutes, getStadium } from "@/lib/data/content";
import { LANDMARKS, roadKmEstimate } from "@/lib/geo";
import { pageMeta } from "@/lib/seo/meta";
import { sportsEventJsonLd, webPageJsonLd } from "@/lib/seo/jsonld";
import { formatDate, formatDateRange } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { AlertCta } from "@/components/AlertCta";
import { ShareWhatsApp } from "@/components/ShareWhatsApp";
import { Breadcrumbs, Container, FaqList, PageIntro, QuickAnswers, SectionHeading } from "@/components/ui";
import { StadiumNext } from "@/components/StadiumNext";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getMatches().map((m) => ({ slug: m.slug }));
}
export const dynamicParams = false;

/** "9:30 am" from the match's ISO start time. */
function startTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
}

export async function generateMetadata({ params }: Params) {
  const m = getMatch((await params).slug);
  if (!m) return {};
  const when = m.date ? formatDateRange(m.date, m.endDate) : "date to be confirmed";
  return pageMeta({
    title: getMatches().filter((x) => x.date)[0]?.id === m.id ? `${m.title}: first match at Varanasi stadium, ${when}` : `${m.title}, ${when} – Varanasi stadium match`,
    description:
      m.status === "completed" && m.result
        ? `${m.title} at the Varanasi International Cricket Stadium, Ganjari, ${when}. Result: ${m.result}`
        : `${m.title} at the Varanasi International Cricket Stadium, Ganjari: ${when}. Dates, start time, how to reach, what's known about entry, and where to follow the score.`,
    path: `/stadium/matches/${m.slug}/`,
    hindiPath: `/hi/stadium/matches/${m.slug}/`,
  });
}

export default async function MatchPage({ params }: Params) {
  const m = getMatch((await params).slug);
  if (!m) notFound();
  const stadium = getStadium();
  const path = `/stadium/matches/${m.slug}/`;
  const when = m.date ? formatDateRange(m.date, m.endDate) : "Date to be confirmed";
  const time = m.date ? startTime(m.date) : null;
  const played = m.status === "completed";
  const first = getMatches().filter((x) => x.date)[0]?.id === m.id;
  const days = m.endDate && m.date ? Math.round((Date.parse(m.endDate) - Date.parse(m.date.slice(0, 10))) / 864e5) + 1 : 1;
  const routes = getRoutes().map((r) => ({ id: r.id, name: r.name, km: r.roadKm ?? roadKmEstimate(r.geo, LANDMARKS.stadium.geo), measured: r.roadKm !== null }));
  const onSale = stadium.ticketStatus === "on-sale";
  const closed = m.entry === "closed-door";

  const faqs = [
    {
      q: played ? `When was the ${m.title} match in Varanasi played, and who won?` : `When is the ${m.title} match in Varanasi?`,
      a: played
        ? `It was played on ${when} at the Varanasi International Cricket Stadium in Ganjari. ${m.result ?? ""} This comes from BCCI's match centre.`
        : `${when}${time ? `, with play scheduled to start at ${time} each day` : ""}, at the Varanasi International Cricket Stadium in Ganjari. This comes from BCCI's match centre.`,
    },
    ...(first
      ? [{ q: "Is this the first match at the Varanasi stadium?", a: "Yes, it is the first match BCCI has listed at this ground. It is an Under-19 domestic match, not an international or IPL game." }]
      : []),
    {
      q: played ? "Could the public watch this match?" : "Are tickets needed? Can the public watch?",
      a: played && closed
        ? "No. The match was reported to be closed-door: UPCA's CEO was quoted as saying outsiders would not be allowed in, because machinery and materials were still on the premises. There were no tickets or passes."
        : onSale
        ? `Tickets are on sale at ${stadium.ticketSeller!.name}. Buy only from the official link on our tickets page.`
        : closed
          ? "No. This match is reported to be closed-door: UPCA's CEO is quoted as saying outsiders will not be allowed in, because machinery and materials are still on the premises. There are no tickets or passes, so don't pay anyone for one."
          : "No ticket sale and no public-entry arrangement has been announced for this match. Don't pay anyone for a ticket or a pass. We'll update this page if BCCI or UPCA announce anything.",
    },
    { q: played ? "Where is the full scorecard?" : "Where can I follow the score?", a: "On BCCI's match centre, which has the official scorecard for this match. The link is on this page." },
  ];

  return (
    <Container>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Stadium", path: "/stadium/" },
          { name: "Matches", path: "/stadium/matches/" },
          { name: m.title, path },
        ]}
      />
      <PageIntro
        title={m.title}
        lead={`${m.competition}. ${played ? "Played" : "Scheduled"} at the Varanasi International Cricket Stadium, Ganjari${first ? ": the first match BCCI has listed at the new ground" : ""}.`}
      />

      {!played && (
        <p className="mb-5">
          <MatchEntryBadge match={m} className="!text-[0.9rem]" />
        </p>
      )}
      <QuickAnswers
        title="Match details"
        checked={stadium.lastChecked}
        items={[
          `Dates: ${when}${days > 1 ? ` (${days}-day match)` : ""}`,
          ...(time && !played ? [`Start of play: ${time} IST each day`] : []),
          `Competition: ${m.competition}`,
          "Venue: Varanasi International Cricket Stadium, Ganjari, near Rajatalab",
          onSale ? `Tickets: on sale at ${stadium.ticketSeller!.name}` : closed ? `Public entry: none, the match ${played ? "was" : "is"} reported to be closed-door` : "Tickets and entry: nothing announced",
          ...(m.result ? [`Result: ${m.result}`] : []),
        ]}
      />
      <p className="mt-3 text-sm">
        <a href={m.officialSourceUrl} target="_blank" rel="noopener nofollow" className="underline">
          Official match page and scorecard on BCCI
        </a>
      </p>
      {(() => {
        const img = getSiteImages();
        return img.stadium ? (
          <div className="mt-8">
            <StadiumImage desktop={img.stadium} mobile={img.stadiumMobile} label="Planned design" className="rounded-[20px]" />
          </div>
        ) : null;
      })()}


      {(m.result || m.log.length > 0) && (
        <section className="mt-12">
          <SectionHeading>{played ? "Result" : "Match so far"}</SectionHeading>
          {m.result && <p className="text-[1.15rem] font-semibold">{m.result}</p>}
          {(m.summary) && <p className="mt-3 max-w-[68ch]">{m.summary}</p>}
          {m.innings.length > 0 && (
            <div className="mt-4 max-w-xl overflow-x-auto">
              <table className="w-full text-left text-[0.95rem]">
                <thead>
                  <tr className="border-b border-border text-sm text-muted">
                    <th className="py-2 pr-4 font-medium">Innings</th>
                    <th className="py-2 pr-4 font-medium">Score</th>
                    <th className="py-2 font-medium">Overs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {m.innings.map((i) => (
                    <tr key={i.team}>
                      <td className="py-2 pr-4">{i.team}</td>
                      <td className="py-2 pr-4 font-semibold">{i.score}</td>
                      <td className="py-2">{i.overs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {m.log.length > 0 && (
            <ol className="mt-4 max-w-[70ch] space-y-3">
              {m.log.map((d) => (
                <li key={d.date}>
                  <time dateTime={d.date} className="text-sm text-muted">
                    {formatDate(d.date)}
                  </time>
                  <p>{d.text}</p>
                </li>
              ))}
            </ol>
          )}
          <p className="mt-3 text-sm text-muted">
            From the official scorecard on{" "}
            <a href={m.officialSourceUrl} target="_blank" rel="noopener nofollow" className="underline">
              BCCI&apos;s match centre
            </a>
            .
          </p>
        </section>
      )}

      {!played && (
        <section className="mt-12">
          <SectionHeading>Can you go and watch?</SectionHeading>
          <div className="prose-local max-w-[68ch]">
            {onSale ? (
              <p>
                Tickets are on sale. Buy only through the official link on our <Link href="/stadium/tickets/">tickets page</Link>.
              </p>
            ) : closed ? (
              <>
                <p>
                  <strong>No.</strong> The match is reported to be closed-door. UPCA&apos;s CEO Ankit Chatterjee is quoted as saying
                  outsiders will not be able to watch and that even the media will not be let in, because large machines and
                  materials are still on the stadium premises. He said fans will have to wait a little longer.
                </p>
                <p>
                  So please don&apos;t travel to Ganjari for this match: you would be turned away at the gate.{" "}
                  <strong>There are no tickets or passes, so don&apos;t pay anyone for one.</strong> You can follow the score on
                  BCCI&apos;s match centre, linked above.
                </p>
                {m.entrySource && (
                  <p className="text-sm text-muted">
                    Source:{" "}
                    <a href={m.entrySource.url} target="_blank" rel="noopener nofollow">
                      {m.entrySource.label}
                    </a>
                    . This is a news report, not an official UPCA notice.
                  </p>
                )}
              </>
            ) : (
              <>
                <p>
                  We don&apos;t know yet. Neither BCCI nor UPCA has announced a ticket sale or a public-entry arrangement for this
                  match, and the stadium is only just opening. If you travel to Ganjari, be ready for the gates to be closed to
                  the public.
                </p>
                <p>
                  <strong>Don&apos;t pay anyone for a ticket or a pass.</strong> If entry is opened, we&apos;ll say so here and on the{" "}
                  <Link href="/stadium/tickets/">tickets page</Link>, with the official source.
                </p>
              </>
            )}
          </div>
        </section>
      )}

      <section className="mt-12">
        <SectionHeading sub="By road only. Leave earlier than your maps app suggests." action={{ href: "/stadium/how-to-reach/", label: "Routes and leave-by planner" }}>
          Getting to the stadium
        </SectionHeading>
        <ul className="max-w-xl divide-y divide-border border-y border-border">
          {routes.map((r) => (
            <li key={r.id} className="flex items-baseline justify-between gap-4 py-2.5">
              <span>{r.name}</span>
              <span className="shrink-0 text-muted">
                {r.measured ? "" : "about "}
                {Math.round(r.km)} km
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-muted">Road distances; ones marked &quot;about&quot; are estimates.</p>
      </section>

      <StadiumNext current="match" />
      <section className="mt-12" aria-labelledby="faq">
        <SectionHeading id="faq">Questions about this match</SectionHeading>
        <FaqList faqs={faqs} checked={stadium.lastChecked} />
      </section>

      <div className="mt-10">
        <ShareWhatsApp text={`${m.title}, ${when}, Varanasi stadium (Ganjari)`} />
      </div>
      <div className="mt-14">
        <AlertCta from="match" />
      </div>
      <JsonLd data={[sportsEventJsonLd(m), webPageJsonLd(path, stadium.lastChecked, "en-IN")]} />
    </Container>
  );
}
