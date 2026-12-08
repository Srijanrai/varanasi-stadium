import { getFaqs, getStadium } from "@/lib/data/content";
import { pageMeta } from "@/lib/seo/meta";
import { JsonLd } from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { formatDate } from "@/lib/format";
import { AlertCta } from "@/components/AlertCta";
import { ShareWhatsApp } from "@/components/ShareWhatsApp";
import { Breadcrumbs, Container, FaqList, PageIntro, SectionHeading } from "@/components/ui";
import { StadiumNext } from "@/components/StadiumNext";

export const metadata = pageMeta({
  title: "Varanasi cricket stadium tickets – price, sale date, how to buy",
  description:
    "Are tickets for the Varanasi (Ganjari) cricket stadium on sale? Ticket price, when sales open, the official seller, and how to avoid fake sellers.",
  path: "/stadium/tickets/",
  hindiPath: "/hi/stadium/tickets/",
});

export default function TicketsPage() {
  const s = getStadium();
  const onSale = s.ticketStatus === "on-sale" && s.ticketSeller;

  return (
    <Container>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Stadium", path: "/stadium/" },
          { name: "Tickets", path: "/stadium/tickets/" },
        ]}
      />
      <PageIntro title="Varanasi stadium tickets — what we know right now" />

      <div
        role="status"
        className={` p-5 sm:p-6 ${onSale ? "border-4 border-ok" : "border-4 border-danger"}`}
      >
        <p className={`font-bold text-[clamp(2rem,7vw,2.8rem)] ${onSale ? "text-ok" : "text-danger"}`}>
          {onSale ? `On sale at ${s.ticketSeller!.name}` : "Not on sale"}
        </p>
        <p className="mt-1">
          {onSale
            ? "Buy only from the official link below."
            : "The first match here (3–6 Dec, Under-19 Cooch Behar Trophy) was reported to be closed-door, with no public entry. No next match and no ticket sale has been announced."}
        </p>
        {onSale && (
          <a
            href={s.ticketSeller!.url}
            target="_blank"
            rel="noopener nofollow"
            className="mt-4 btn btn-primary"
          >
            Go to {s.ticketSeller!.name}
          </a>
        )}
        <p className="mt-3 text-sm text-muted">Last checked {formatDate(s.lastChecked)}</p>
      </div>

      <div className="prose-local mt-10">
        {!onSale && (
          <>
            <p>
              We get this question more than any other, so here&apos;s the straight answer: there are no tickets to buy right
              now. Nobody — no agent, no Instagram page, no &quot;insider&quot; — has them.
            </p>
            <p>
              If tickets are sold for a match here, it will be only through the platform BCCI or UPCA chooses.
              The moment that happens, we&apos;ll put the link at the top of this page.
            </p>
          </>
        )}
        <p>
          <strong>We never sell tickets</strong>, and we never will.
        </p>
      </div>

      {!onSale && (
      <section className="mt-12">
        <SectionHeading>Varanasi cricket stadium ticket price</SectionHeading>
        <div className="prose-local max-w-[68ch]">
          <p>
            There is no ticket price yet: none has been published for any match here. Prices are set by the organisers for each match,
            so a Ranji Trophy game, an IPL match and a WPL match will all be priced differently, by different people.
          </p>
          <p>
            When a match is announced we&apos;ll list the official price bands here, stand by stand, the day they&apos;re
            published, together with the official link. Any price quoted for this stadium today is made up.
          </p>
        </div>
      </section>
      )}

      <section className="mt-12">
        <SectionHeading>How not to get cheated</SectionHeading>
        <ol className="max-w-[68ch] list-decimal space-y-3 pl-5">
          <li>Never pay anyone on UPI for &quot;early&quot; or &quot;VIP&quot; tickets to this stadium.</li>
          <li>Buy only from the official link. Check the website address letter by letter before you pay.</li>
          <li>
            If you&apos;ve been cheated, report it at{" "}
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener" className="link">
              cybercrime.gov.in
            </a>{" "}
            or call 1930.
          </li>
        </ol>
      </section>

      <StadiumNext current="tickets" />
      <section className="mt-12" aria-labelledby="faq">
        <SectionHeading id="faq">Ticket questions</SectionHeading>
        <FaqList faqs={getFaqs("tickets.en")} checked={s.lastChecked} />
      </section>

      <div className="mt-8">
        <ShareWhatsApp text="Heads up: no tickets are on sale yet for the Varanasi stadium. Anyone selling them now is a scam." label="Warn your friends on WhatsApp" />
      </div>

      <div className="mt-14">
        <AlertCta from="tickets" />
      </div>
      <JsonLd data={webPageJsonLd("/stadium/tickets/", s.lastChecked, "en-IN")} />
    </Container>
  );
}
