import { StadiumImage } from "@/components/StadiumImage";
import { getSiteImages } from "@/lib/data/content";
import Link from "next/link";
import { getStadium } from "@/lib/data/content";
import { pageMeta } from "@/lib/seo/meta";
import { JsonLd } from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { AlertCta } from "@/components/AlertCta";
import { StadiumNext } from "@/components/StadiumNext";
import { Breadcrumbs, Container, FaqList, PageIntro, QuickAnswers, SectionHeading, Sources } from "@/components/ui";

const PATH = "/stadium/seating-gates-parking/";

export const metadata = pageMeta({
  title: "Varanasi Cricket Stadium seating capacity, gates, parking & facilities",
  description:
    "Varanasi (Ganjari) cricket stadium: about 30,000 seats, six entry gates, parking for about 1,500 vehicles, 32 corporate boxes and what is still not announced, with sources.",
  path: PATH,
  hindiPath: "/hi/stadium/seating-gates-parking/",
});

const MYKHEL = { label: "MyKhel, 20 Nov 2026", url: "https://www.mykhel.com/cricket/varanasi-cricket-stadium-features-9-pitches-32-corporate-boxes-and-25-minute-drainage-system-459639.html" };
const EVENTFAQS = { label: "EventFAQs, 20 Nov 2026", url: "https://in.eventfaqs.com/2026/11/20/varanasi-cricket-stadium-set-for-december-2-opening-adds-new-venue-to-indias-sporting-infrastructure/" };
const GULF = { label: "Gulf News, 16 Sep 2026", url: "https://gulfnews.com/sport/cricket/varanasi-stadium-reportedly-set-to-host-wpl-in-2027-eyes-future-ipl-matches-1.500676250" };

// Every figure below is as reported by the named news source; none is an official BCCI/UPCA publication.
const SECTIONS: { id: string; title: string; rows: [string, string][]; note?: string }[] = [
  {
    id: "seating",
    title: "Seating capacity and stands",
    rows: [
      ["Seating capacity", "About 30,000 (reports say it can be expanded to 40,000)"],
      ["Corporate boxes", "32 (17 on the first floor, 15 on the second)"],
      ["Design of the stands", "Stepped like the ghats of Varanasi, under a crescent-shaped roof"],
      ["Stand names and seating plan", "Not announced yet"],
    ],
    note: "No official seating plan, stand names or block numbers have been published. Any seating chart you see online today is a guess.",
  },
  {
    id: "gates",
    title: "Gates and entry",
    rows: [
      ["Entry gates", "Six for spectators and VIPs; players have a separate entrance"],
      ["Main spectator entry", "On the Ring Road side"],
      ["Which gate for which stand", "Not announced yet"],
      ["Gate opening time, bag rules, banned items", "Not announced yet"],
      ["Security", "The whole campus is reported to be under CCTV"],
    ],
  },
  {
    id: "parking",
    title: "Parking",
    rows: [
      ["Parking capacity", "About 1,500 vehicles (reports say it can be expanded to 2,500)"],
      ["Parking fee, passes, two-wheeler parking", "Not announced yet"],
    ],
    note: "Until match-day parking arrangements are published, plan on a cab or shared transport rather than your own car.",
  },
  {
    id: "ground",
    title: "The ground and player facilities",
    rows: [
      ["Pitches", "9 on the main ground, 5 more on a separate practice ground"],
      ["Boundaries", "65 metres on each side"],
      ["Floodlights", "Six trident-shaped towers, each 65 metres tall with 95 lights"],
      ["Drainage", "Built to clear up to 100 mm of rain and have play ready in 20–25 minutes"],
      ["Players", "Dressing rooms, two gyms, a jacuzzi for each team, dugouts"],
      ["Media centre", "Inside the damru-shaped building"],
    ],
  },
];

const FAQS = [
  { q: "What is the seating capacity of the Varanasi cricket stadium?", a: "About 30,000 spectators, according to news reports. Reports also say the design allows it to be expanded to 40,000." },
  { q: "How many gates does the Varanasi stadium have?", a: "Reports say there are six entry gates for spectators and VIPs, plus a separate entrance for players. The main spectator entry is on the Ring Road side. Which gate serves which stand has not been announced." },
  { q: "Is there parking at the Varanasi cricket stadium?", a: "Reports say there is parking for about 1,500 vehicles, expandable to 2,500. Fees, passes and match-day arrangements have not been announced, so plan on a cab or shared transport for now." },
  { q: "Is there a seating plan or stand map?", a: "Not yet. No official seating plan, stand names or block numbers have been published. We'll add them here the day they are." },
  { q: "What can I carry inside the stadium?", a: "No bag policy or list of banned items has been announced for this stadium yet. We'll list them here, with the official source, when they are." },
  { q: "How big is the ground?", a: "Reports give boundaries of 65 metres on each side, with nine pitches on the main ground and five more on a separate practice ground." },
];

export default function StadiumFacilitiesPage() {
  const stadium = getStadium();
  return (
    <Container>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Stadium", path: "/stadium/" },
          { name: "Seating, gates & parking", path: PATH },
        ]}
      />
      <PageIntro
        title="Varanasi stadium: seating, gates, parking and facilities"
        lead="What's known about the inside of the Varanasi International Cricket Stadium at Ganjari, and what hasn't been announced. Every figure is from a named news report; nothing here is guessed."
      />

      <QuickAnswers
        title="In short"
        checked={stadium.lastChecked}
        items={[
          "Seats: about 30,000",
          "Entry gates: six, with the main spectator entry on the Ring Road side",
          "Parking: about 1,500 vehicles",
          "Corporate boxes: 32",
          "Seating plan, gate-by-stand map, bag rules: not announced yet",
        ]}
      />


      {(() => {
        const img = getSiteImages();
        return img.stadium ? (
          <div className="mt-8">
            <StadiumImage desktop={img.stadiumMobile ?? img.stadium} mobile={img.stadium} label="Planned design" className="rounded-[20px]" />
          </div>
        ) : null;
      })()}
      {SECTIONS.map((s) => (
        <section key={s.id} className="mt-12" aria-labelledby={s.id}>
          <SectionHeading id={s.id}>{s.title}</SectionHeading>
          <dl className="card max-w-3xl divide-y divide-border px-5">
            {s.rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[16rem_1fr] sm:gap-4">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className={v.startsWith("Not announced") ? "text-muted" : "font-semibold"}>{v}</dd>
              </div>
            ))}
          </dl>
          {s.note && <p className="mt-3 max-w-[68ch] text-sm text-muted">{s.note}</p>}
        </section>
      ))}

      <div className="mt-6">
        <Sources sources={[MYKHEL, EVENTFAQS, GULF]} />
      </div>

      <aside className="mt-10 max-w-3xl rounded-2xl bg-[var(--cream)] p-5">
        <h2 className="text-[1.1rem] font-semibold">This information may change</h2>
        <p className="mt-1.5 text-sm">
          The stadium is only just opening, and these figures come from news reports, not from an official BCCI or UPCA
          document. We&apos;ll update this page as official details are published. For getting there, see{" "}
          <Link href="/stadium/how-to-reach/" className="underline">
            how to reach the stadium
          </Link>
          ; for tickets, see the{" "}
          <Link href="/stadium/tickets/" className="underline">
            tickets page
          </Link>
          .
        </p>
      </aside>

      <StadiumNext current="facilities" />

      <section className="mt-12" aria-labelledby="faq">
        <SectionHeading id="faq">Questions about seating, gates and parking</SectionHeading>
        <FaqList faqs={FAQS} checked={stadium.lastChecked} />
      </section>

      <div className="mt-14">
        <AlertCta from="facilities" />
      </div>
      <JsonLd data={webPageJsonLd(PATH, stadium.lastChecked, "en-IN")} />
    </Container>
  );
}
