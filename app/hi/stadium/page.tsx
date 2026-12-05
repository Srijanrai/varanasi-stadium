import Link from "next/link";
import { getFaqs, getNextMatch, getSiteImages, getStadium } from "@/lib/data/content";
import { pageMeta } from "@/lib/seo/meta";
import { stadiumJsonLd , webPageJsonLd } from "@/lib/seo/jsonld";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { StatusBoard } from "@/components/StatusBoard";
import { AlertCta } from "@/components/AlertCta";
import { ShareWhatsApp } from "@/components/ShareWhatsApp";
import { StadiumImage } from "@/components/StadiumImage";
import { IconCalendar, IconCrane, IconRoute, IconTicket } from "@/components/icons";
import { Breadcrumbs, Container, FaqList, SectionHeading } from "@/components/ui";
import { StadiumNext } from "@/components/StadiumNext";

export const metadata = pageMeta({
  title: "वाराणसी क्रिकेट स्टेडियम (गंजारी): नाम, जगह, सीटें, मैच कब है",
  description:
    "वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, यानी गंजारी स्टेडियम, राजातालाब के पास है और इसमें लगभग 30,000 सीटें हैं। पहला मैच: 3–6 दिसंबर 2026। टिकट, रास्ता और ताज़ा जानकारी।",
  path: "/hi/stadium/",
  englishPath: "/stadium/",
});

// Mirrors the English /stadium/ page. Construction updates are still English-only.
const PLAN = [
  { href: "/hi/stadium/how-to-reach/", title: "कैसे पहुँचें", body: "रास्ते, समय और निकलने का प्लानर", Icon: IconRoute },
  { href: "/hi/stadium/tickets/", title: "टिकट", body: "क्या पता है, और धोखे से कैसे बचें", Icon: IconTicket },
  { href: "/hi/stadium/matches/", title: "मैच", body: "सिर्फ़ आधिकारिक रूप से घोषित मैच", Icon: IconCalendar },
  { href: "/stadium/construction-updates/", title: "निर्माण", body: "प्रगति और स्रोत (अंग्रेज़ी में)", Icon: IconCrane, en: true },
];

const FACTS = [
  ["नाम", "वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम (गंजारी स्टेडियम)"],
  ["जगह", "गंजारी, राजातालाब के पास, वाराणसी"],
  ["सीटें", "लगभग 30,000"],
  ["गेट", "छह, मुख्य एंट्री रिंग रोड की तरफ़"],
  ["पार्किंग", "लगभग 1,500 गाड़ियाँ"],
  ["बताया गया ख़र्च", "₹330–450 करोड़ (ख़बरों में अलग-अलग)"],
  ["पहला मैच", "3–6 दिसंबर 2026, अंडर-19 कूच बिहार ट्रॉफी"],
  ["कैंट से दूरी", "सड़क से लगभग 15–18 किमी"],
];

export default function HindiStadiumPage() {
  const s = getStadium();
  const images = getSiteImages();
  const faqs = getFaqs("stadium.hi");

  return (
    <div lang="hi">
      <Container>
        <Breadcrumbs items={[{ name: "होम", path: "/hi/" }, { name: "स्टेडियम", path: "/hi/stadium/" }]} />

        <div className="mt-4">
          <StadiumImage desktop={images.stadium ?? images.hero} mobile={images.stadiumMobile} label="प्रस्तावित डिज़ाइन" priority className="rounded-[20px]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#021e3a]/90 via-[#021e3a]/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
              <span className="text-xs font-semibold text-gold">गंजारी, राजातालाब · लगभग 30,000 सीटें</span>
              <h1 className="mt-2 text-[clamp(1.7rem,6vw,2.9rem)] leading-[1.25]">वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम</h1>
            </div>
          </StadiumImage>
        </div>

        <p className="mt-6 max-w-[62ch] text-[1.05rem] leading-relaxed text-muted">
          <strong className="text-ink">वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम</strong>, जिसे लोग गंजारी स्टेडियम कहते हैं, राजातालाब के पास
          गंजारी में है। वाराणसी कैंट स्टेशन से सड़क के रास्ते यह लगभग 15–18 किमी दूर है, और इसमें लगभग 30,000 सीटें हैं। BCCI ने यहाँ का
          पहला मैच 3–6 दिसंबर 2026 के लिए तय किया: कूच बिहार ट्रॉफी (अंडर-19) का मुकाबला, जो ख़बरों के मुताबिक़ बंद दरवाज़ों वाला मैच है।
          {s.ticketStatus !== "on-sale" && " अभी कोई टिकट बिक्री पर नहीं है।"} यहाँ जानिए क्या पक्का है, क्या सिर्फ़ चर्चा है, और आने की तैयारी कैसे करें।
        </p>

        <div className="mt-6">
          <StatusBoard stadium={s} nextMatch={getNextMatch()} lang="hi" />
        </div>

        <section className="mt-12">
          <SectionHeading>मैच के दिन की तैयारी</SectionHeading>
          <ul className="grid grid-cols-4 gap-2 sm:gap-4">
            {PLAN.map(({ href, title, body, Icon, en }) => (
              <li key={href}>
                <Link
                  href={href}
                  hrefLang={en ? "en" : undefined}
                  className="card group flex h-full flex-col items-center gap-2 p-3 text-center transition-transform hover:-translate-y-0.5 sm:p-5"
                >
                  <span className="icon-tile h-11 w-11 sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                  <span className="text-[0.78rem] font-semibold leading-snug sm:text-base">{title}</span>
                  <span className="hidden text-xs text-muted sm:block sm:text-sm">{body}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/hi/stadium/seating-gates-parking/" className="underline underline-offset-4">
              सीटें, गेट, पार्किंग और सुविधाएँ
            </Link>
            <Link href="/hi/stadium/wpl-2027/" className="underline underline-offset-4">
              क्या WPL 2027 वाराणसी में होगा?
            </Link>
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <SectionHeading>मुख्य बातें</SectionHeading>
          <dl className="card divide-y divide-border px-5">
            {FACTS.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted">आख़िरी जाँच: {formatDate(s.lastChecked, "hi-IN")}</p>
        </section>

        <StadiumNext current="stadium" lang="hi" />
        <section className="mt-12 max-w-3xl" aria-labelledby="faq">
          <SectionHeading id="faq">लोग क्या पूछते हैं</SectionHeading>
          <FaqList faqs={faqs} />
          <p className="mt-2 text-xs text-muted">जवाबों की आख़िरी जाँच: {formatDate(s.lastChecked, "hi-IN")}</p>
        </section>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ShareWhatsApp text="वाराणसी के नए क्रिकेट स्टेडियम के बारे में अब तक की पूरी जानकारी:" label="WhatsApp पर भेजें" />
          <Link href="/stadium/" hrefLang="en" className="link text-sm">
            Read this page in English
          </Link>
        </div>

        <div className="mt-12">
          <AlertCta from="hi-stadium" lang="hi" />
        </div>
        <JsonLd data={webPageJsonLd("/hi/stadium/", s.lastChecked, "hi-IN")} />
      </Container>
      <JsonLd data={stadiumJsonLd()} />
    </div>
  );
}
