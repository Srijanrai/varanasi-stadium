import Link from "next/link";
import { getSiteImages, getStadium } from "@/lib/data/content";
import { pageMeta } from "@/lib/seo/meta";
import { JsonLd } from "@/components/JsonLd";
import { webPageJsonLd } from "@/lib/seo/jsonld";
import { AlertCta } from "@/components/AlertCta";
import { StadiumNext } from "@/components/StadiumNext";
import { StadiumImage } from "@/components/StadiumImage";
import { Breadcrumbs, Container, FaqList, PageIntro, QuickAnswers, SectionHeading, Sources } from "@/components/ui";

const PATH = "/hi/stadium/seating-gates-parking/";

export const metadata = pageMeta({
  title: "वाराणसी क्रिकेट स्टेडियम में कितनी सीटें हैं? गेट और पार्किंग",
  description:
    "वाराणसी (गंजारी) क्रिकेट स्टेडियम में कितनी सीटें हैं, कितने गेट हैं, पार्किंग कहाँ है, और क्या अभी घोषित नहीं हुआ है। हर आँकड़ा स्रोत के साथ।",
  path: PATH,
  englishPath: "/stadium/seating-gates-parking/",
});

const SOURCES = [
  { label: "MyKhel, 20 नवंबर 2026", url: "https://www.mykhel.com/cricket/varanasi-cricket-stadium-features-9-pitches-32-corporate-boxes-and-25-minute-drainage-system-459639.html" },
  { label: "EventFAQs, 20 नवंबर 2026", url: "https://in.eventfaqs.com/2026/11/20/varanasi-cricket-stadium-set-for-december-2-opening-adds-new-venue-to-indias-sporting-infrastructure/" },
  { label: "Gulf News, 16 सितंबर 2026", url: "https://gulfnews.com/sport/cricket/varanasi-stadium-reportedly-set-to-host-wpl-in-2027-eyes-future-ipl-matches-1.500676250" },
];

const NA = "अभी घोषित नहीं";
// Hindi twin of /stadium/seating-gates-parking/. Keep the figures in step with the English page.
const SECTIONS: { id: string; title: string; rows: [string, string][]; note?: string }[] = [
  {
    id: "seating",
    title: "सीटें और स्टैंड",
    rows: [
      ["बैठने की क्षमता", "लगभग 30,000 (ख़बरों के मुताबिक़ 40,000 तक बढ़ाई जा सकती है)"],
      ["कॉरपोरेट बॉक्स", "32 (पहली मंज़िल पर 17, दूसरी पर 15)"],
      ["स्टैंड का डिज़ाइन", "काशी के घाटों की सीढ़ियों जैसा, अर्धचंद्र के आकार की छत के नीचे"],
      ["स्टैंड के नाम और सीटिंग प्लान", NA],
    ],
    note: "कोई आधिकारिक सीटिंग प्लान, स्टैंड के नाम या ब्लॉक नंबर जारी नहीं हुए हैं। अभी इंटरनेट पर दिखने वाला कोई भी सीटिंग चार्ट अंदाज़ा है।",
  },
  {
    id: "gates",
    title: "गेट और एंट्री",
    rows: [
      ["एंट्री गेट", "दर्शकों और VIP के लिए छह; खिलाड़ियों का अलग प्रवेश द्वार"],
      ["दर्शकों की मुख्य एंट्री", "रिंग रोड की तरफ़ से"],
      ["किस स्टैंड के लिए कौन-सा गेट", NA],
      ["गेट खुलने का समय, बैग के नियम, प्रतिबंधित सामान", NA],
      ["सुरक्षा", "ख़बरों के मुताबिक़ पूरा परिसर CCTV की निगरानी में है"],
    ],
  },
  {
    id: "parking",
    title: "पार्किंग",
    rows: [
      ["पार्किंग क्षमता", "लगभग 1,500 गाड़ियाँ (ख़बरों के मुताबिक़ 2,500 तक बढ़ाई जा सकती है)"],
      ["पार्किंग शुल्क, पास, दोपहिया पार्किंग", NA],
    ],
    note: "जब तक मैच वाले दिन की पार्किंग व्यवस्था जारी नहीं होती, अपनी गाड़ी की जगह टैक्सी या शेयर्ड गाड़ी का प्लान बनाइए।",
  },
  {
    id: "ground",
    title: "मैदान और खिलाड़ियों की सुविधाएँ",
    rows: [
      ["पिच", "मुख्य मैदान पर 9, अलग प्रैक्टिस मैदान पर 5 और"],
      ["बाउंड्री", "हर तरफ़ 65 मीटर"],
      ["फ़्लडलाइट", "त्रिशूल के आकार के छह टावर, हर एक 65 मीटर ऊँचा और 95 लाइटों वाला"],
      ["ड्रेनेज", "100 मिमी तक बारिश निकालने और 20–25 मिनट में खेल शुरू कराने लायक़"],
      ["खिलाड़ी", "ड्रेसिंग रूम, दो जिम, हर टीम के लिए जकूज़ी, डगआउट"],
      ["मीडिया सेंटर", "डमरू के आकार की इमारत में"],
    ],
  },
];

const FAQS = [
  { q: "वाराणसी क्रिकेट स्टेडियम में कितनी सीटें हैं?", a: "ख़बरों के मुताबिक़ लगभग 30,000 दर्शक बैठ सकते हैं। ख़बरों में यह भी है कि डिज़ाइन ऐसा है कि क्षमता 40,000 तक बढ़ाई जा सकती है।" },
  { q: "वाराणसी स्टेडियम में कितने गेट हैं?", a: "ख़बरों के मुताबिक़ दर्शकों और VIP के लिए छह एंट्री गेट हैं, और खिलाड़ियों के लिए अलग प्रवेश द्वार। दर्शकों की मुख्य एंट्री रिंग रोड की तरफ़ से है। किस स्टैंड के लिए कौन-सा गेट है, यह अभी घोषित नहीं हुआ है।" },
  { q: "क्या वाराणसी क्रिकेट स्टेडियम में पार्किंग है?", a: "ख़बरों के मुताबिक़ लगभग 1,500 गाड़ियों की पार्किंग है, जिसे 2,500 तक बढ़ाया जा सकता है। शुल्क, पास और मैच वाले दिन की व्यवस्था घोषित नहीं हुई है, इसलिए फ़िलहाल टैक्सी या शेयर्ड गाड़ी का प्लान बनाइए।" },
  { q: "क्या कोई सीटिंग प्लान या स्टैंड का नक़्शा है?", a: "अभी नहीं। कोई आधिकारिक सीटिंग प्लान, स्टैंड के नाम या ब्लॉक नंबर जारी नहीं हुए हैं। जिस दिन होंगे, हम यहाँ जोड़ देंगे।" },
  { q: "स्टेडियम के अंदर क्या ले जा सकते हैं?", a: "इस स्टेडियम के लिए बैग के नियम या प्रतिबंधित सामान की सूची अभी घोषित नहीं हुई है। घोषित होते ही हम आधिकारिक स्रोत के साथ यहाँ लिख देंगे।" },
  { q: "मैदान कितना बड़ा है?", a: "ख़बरों के मुताबिक़ बाउंड्री हर तरफ़ 65 मीटर है, मुख्य मैदान पर नौ पिच हैं और अलग प्रैक्टिस मैदान पर पाँच और।" },
];

export default function HindiStadiumFacilitiesPage() {
  const stadium = getStadium();
  const img = getSiteImages();
  return (
    <div lang="hi">
      <Container>
        <Breadcrumbs
          items={[
            { name: "होम", path: "/hi/" },
            { name: "स्टेडियम", path: "/hi/stadium/" },
            { name: "सीटें, गेट और पार्किंग", path: PATH },
          ]}
        />
        <PageIntro
          title="वाराणसी स्टेडियम: सीटें, गेट, पार्किंग और सुविधाएँ"
          lead="गंजारी के वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम के अंदर के बारे में क्या पता है, और क्या अभी घोषित नहीं हुआ है। हर आँकड़ा किसी नाम वाली ख़बर से है; यहाँ कुछ भी अंदाज़े से नहीं लिखा गया।"
        />

        <QuickAnswers
          title="संक्षेप में"
          checked={stadium.lastChecked}
          items={[
            "सीटें: लगभग 30,000",
            "एंट्री गेट: छह, दर्शकों की मुख्य एंट्री रिंग रोड की तरफ़ से",
            "पार्किंग: लगभग 1,500 गाड़ियाँ",
            "कॉरपोरेट बॉक्स: 32",
            "सीटिंग प्लान, गेट-स्टैंड का नक़्शा, बैग के नियम: अभी घोषित नहीं",
          ]}
        />

        {img.stadium && (
          <div className="mt-8">
            <StadiumImage desktop={img.stadiumMobile ?? img.stadium} mobile={img.stadium} label="प्रस्तावित डिज़ाइन" className="rounded-[20px]" />
          </div>
        )}

        {SECTIONS.map((s) => (
          <section key={s.id} className="mt-12" aria-labelledby={s.id}>
            <SectionHeading id={s.id}>{s.title}</SectionHeading>
            <dl className="card max-w-3xl divide-y divide-border px-5">
              {s.rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[16rem_1fr] sm:gap-4">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className={v === NA ? "text-muted" : "font-semibold"}>{v}</dd>
                </div>
              ))}
            </dl>
            {s.note && <p className="mt-3 max-w-[68ch] text-sm text-muted">{s.note}</p>}
          </section>
        ))}

        <div className="mt-6">
          <Sources sources={SOURCES} />
        </div>

        <aside className="mt-10 max-w-3xl rounded-2xl bg-[var(--cream)] p-5">
          <h2 className="text-[1.1rem] font-semibold">यह जानकारी बदल सकती है</h2>
          <p className="mt-1.5 text-sm leading-relaxed">
            स्टेडियम अभी-अभी शुरू हो रहा है, और ये आँकड़े ख़बरों से हैं, BCCI या UPCA के किसी आधिकारिक दस्तावेज़ से नहीं। आधिकारिक जानकारी
            आते ही हम यह पेज अपडेट करेंगे। पहुँचने के लिए{" "}
            <Link href="/hi/stadium/how-to-reach/" className="underline">
              स्टेडियम कैसे पहुँचें
            </Link>{" "}
            देखिए, और टिकट के लिए{" "}
            <Link href="/hi/stadium/tickets/" className="underline">
              टिकट पेज
            </Link>
            ।
          </p>
        </aside>

        <StadiumNext current="facilities" lang="hi" />

        <section className="mt-12" aria-labelledby="faq">
          <SectionHeading id="faq">सीटों, गेट और पार्किंग के बारे में सवाल</SectionHeading>
          <FaqList faqs={FAQS} checked={stadium.lastChecked} />
        </section>

        <div className="mt-14">
          <AlertCta from="facilities-hi" lang="hi" />
        </div>
        <JsonLd data={webPageJsonLd(PATH, stadium.lastChecked, "hi-IN")} />
      </Container>
    </div>
  );
}
