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

const PATH = "/hi/stadium/wpl-2027/";

export const metadata = pageMeta({
  title: "क्या WPL 2027 वाराणसी में होगा? नहीं: मैच वडोदरा और मुंबई में",
  description:
    "क्या WPL 2027 के मैच वाराणसी क्रिकेट स्टेडियम में होंगे? नहीं। BCCI के शेड्यूल में सभी 22 मैच वडोदरा और मुंबई में हैं। क्या ख़बरें थीं, क्या घोषित हुआ, और वाराणसी के लिए आगे क्या।",
  path: PATH,
  englishPath: "/stadium/wpl-2027/",
});

const SOURCES = {
  telangana: { label: "Telangana Today (PTI), 4 नवंबर 2026", url: "https://telanganatoday.com/bcci-announces-wpl-2027-schedule-vadodara-and-mumbai-to-host-22-matches" },
  bs: { label: "Business Standard, 5 नवंबर 2026", url: "https://www.business-standard.com/amp/cricket/news/wpl-2027-full-schedule-live-match-time-ist-venues-format-streaming-126110500523_1.html" },
  gulf: { label: "Gulf News, 16 सितंबर 2026", url: "https://gulfnews.com/sport/cricket/varanasi-stadium-reportedly-set-to-host-wpl-in-2027-eyes-future-ipl-matches-1.500676250" },
  crictracker: { label: "CricTracker, 16 सितंबर 2026", url: "https://www.crictracker.com/cricket-news/wpl-2027-auction-likely-on-october-29-in-kochi-brabourne-stadium-confirmed-as-venue-5875/" },
};

// Hindi twin of /stadium/wpl-2027/. Keep the facts in step with the English page.
export default function HindiWpl2027Page() {
  const stadium = getStadium();
  const next = getNextMatch();
  const brabourne = getSiteImages().brabourne;
  const nextTitle = next ? (next.titleHi ?? next.title) : null;
  const nextWhen = next?.date ? formatDateRange(next.date, next.endDate, "hi-IN") : null;
  const faqs = [
    { q: "क्या WPL 2027 वाराणसी में खेला जाएगा?", a: "नहीं। नवंबर 2026 की शुरुआत में घोषित BCCI के शेड्यूल में सभी 22 मैच वडोदरा और मुंबई में हैं। वाराणसी स्टेडियम WPL 2027 का वेन्यू नहीं है।" },
    { q: "लोगों को वाराणसी में WPL मैच की उम्मीद क्यों थी?", a: "सितंबर 2026 की ख़बरों में था कि WPL की गवर्निंग काउंसिल ने मुंबई और वडोदरा के साथ वाराणसी पर भी चर्चा की, बशर्ते नया स्टेडियम समय पर तैयार हो। जब शेड्यूल आया, तो उसमें वाराणसी नहीं था।" },
    { q: "WPL 2027 कब और कहाँ है?", a: "14 जनवरी से 7 फ़रवरी 2027 तक। पहले 11 मैच 24 जनवरी तक वडोदरा में; बाक़ी मैच 26 जनवरी से मुंबई के ब्रेबोर्न स्टेडियम में, प्लेऑफ़ और फ़ाइनल समेत। मैच शाम 7:30 बजे शुरू होंगे।" },
    { q: "क्या वाराणसी के लिए WPL टिकट ख़रीद सकते हैं?", a: "नहीं। 2027 में वाराणसी में कोई WPL मैच नहीं है, इसलिए ऐसा कोई भी टिकट नकली है। पैसे न दें, और cybercrime.gov.in पर शिकायत करें या 1930 पर कॉल करें।" },
    { q: "क्या वाराणसी में IPL मैच होंगे?", a: "कुछ भी घोषित नहीं हुआ है। हम इस साइट पर कोई मैच तभी जोड़ते हैं जब BCCI या UPCA उसे प्रकाशित करें।" },
  ];

  return (
    <div lang="hi">
      <Container>
        <Breadcrumbs
          items={[
            { name: "होम", path: "/hi/" },
            { name: "स्टेडियम", path: "/hi/stadium/" },
            { name: "WPL 2027", path: PATH },
          ]}
        />
        <PageIntro
          title="क्या WPL 2027 वाराणसी में होगा?"
          lead="नहीं। 2027 की विमेंस प्रीमियर लीग के लिए BCCI के शेड्यूल में सिर्फ़ वडोदरा और मुंबई हैं। सितंबर में वाराणसी के नए स्टेडियम पर चर्चा ज़रूर हुई थी, लेकिन अंतिम सूची में वह नहीं है।"
        />

        <QuickAnswers
          title="सीधा जवाब"
          checked={stadium.lastChecked}
          items={[
            "WPL 2027 वाराणसी में: नहीं",
            "वेन्यू: वडोदरा (BCA स्टेडियम, कोटांबी) और मुंबई (ब्रेबोर्न स्टेडियम)",
            "तारीख़ें: 14 जनवरी से 7 फ़रवरी 2027, कुल 22 मैच",
            ...(nextTitle && nextWhen ? [`वाराणसी में जो मैच है: ${nextTitle}, ${nextWhen}`] : []),
          ]}
        />

        <section className="mt-12 max-w-[70ch]">
          <SectionHeading>BCCI ने क्या घोषित किया</SectionHeading>
          <div className="prose-local">
            <p>
              नवंबर 2026 की शुरुआत में BCCI ने WPL 2027 का पूरा शेड्यूल जारी किया और वेन्यू तय किए। टूर्नामेंट 14 जनवरी से 7 फ़रवरी 2027 तक
              चलेगा, और वडोदरा व मुंबई में 11-11 मैच होंगे।
            </p>
            <ul>
              <li>
                <strong>वडोदरा:</strong> पहले 11 मैच, 24 जनवरी तक, कोटांबी के BCA स्टेडियम में।
              </li>
              <li>
                <strong>मुंबई:</strong> बाक़ी 11 मैच 26 जनवरी से, क्रिकेट क्लब ऑफ़ इंडिया के ब्रेबोर्न स्टेडियम में, प्लेऑफ़ और 7 फ़रवरी के
                फ़ाइनल समेत।
              </li>
            </ul>
            <p>शेड्यूल में वाराणसी का नाम नहीं है।</p>
          </div>
          {brabourne && (
            <figure className="mt-5">
              <Photo photo={brabourne} aspect="aspect-[16/9]" sizes="(min-width:768px) 640px, 100vw" className="rounded-2xl" />
              <figcaption className="mt-1.5 text-sm text-muted">मुंबई का ब्रेबोर्न स्टेडियम, जहाँ WPL 2027 का दूसरा हिस्सा और फ़ाइनल होगा। यह 2008 की पुरानी तस्वीर है।</figcaption>
              <PhotoCredit photo={brabourne} />
            </figure>
          )}
          <div className="mt-3">
            <Sources sources={[SOURCES.telangana, SOURCES.bs]} />
          </div>
        </section>

        <section className="mt-12 max-w-[70ch]">
          <SectionHeading>पहले क्या ख़बरें थीं</SectionHeading>
          <div className="prose-local">
            <p>
              सितंबर 2026 के मध्य में कई जगह ख़बर छपी कि WPL की गवर्निंग काउंसिल ने मुंबई और वडोदरा के साथ वाराणसी पर भी एक संभावित
              वेन्यू के तौर पर चर्चा की। ख़बरों में था कि BCCI पहले देखेगा कि नया स्टेडियम तैयार है या नहीं, और किसी नए मैदान पर बड़े टूर्नामेंट से
              पहले कुछ घरेलू मैच होने चाहिए।
            </p>
            <p>इसीलिए आपको अब भी &quot;वाराणसी में WPL&quot; वाली ख़बरें और वीडियो दिख सकते हैं। वे शेड्यूल घोषित होने से पहले के हैं।</p>
          </div>
          <div className="mt-3">
            <Sources sources={[SOURCES.gulf, SOURCES.crictracker]} />
          </div>
        </section>

        <section className="mt-12 max-w-[70ch]">
          <SectionHeading>वाराणसी स्टेडियम के लिए आगे क्या</SectionHeading>
          <div className="prose-local">
            <p>
              {next ? (
                <>
                  BCCI ने यहाँ जो पहला मैच दर्ज किया है, वह है{" "}
                  <Link href={`/hi/stadium/matches/${next.slug}/`}>
                    {nextTitle}
                    {nextWhen ? `, ${nextWhen}` : ""}
                  </Link>
                  । यह घरेलू मैच है।
                </>
              ) : (
                <>
                  BCCI या UPCA ने इस मैदान के लिए जो मैच दर्ज किए हैं, वे हमारे <Link href="/hi/stadium/matches/">मैच पेज</Link> पर हैं।
                </>
              )}{" "}
              वाराणसी के लिए कोई IPL या अंतरराष्ट्रीय मैच घोषित नहीं हुआ है। हम <Link href="/hi/stadium/matches/">मैच पेज</Link> पर कोई मैच तभी
              जोड़ते हैं जब वह आधिकारिक हो, इसलिए वही देखते रहिए।
            </p>
          </div>
        </section>

        <StadiumNext current="wpl" lang="hi" />

        <section className="mt-12" aria-labelledby="faq">
          <SectionHeading id="faq">WPL और वाराणसी के बारे में सवाल</SectionHeading>
          <FaqList faqs={faqs} checked={stadium.lastChecked} />
        </section>

        <div className="mt-14">
          <AlertCta from="wpl-2027-hi" lang="hi" />
        </div>
        <JsonLd data={webPageJsonLd(PATH, stadium.lastChecked, "hi-IN")} />
      </Container>
    </div>
  );
}
