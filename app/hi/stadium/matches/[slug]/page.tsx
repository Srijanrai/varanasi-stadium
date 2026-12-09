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

/** "सुबह 9:30 बजे" from the match's ISO start time. */
function startTime(iso: string) {
  const [h, min] = new Date(iso).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).split(":").map(Number);
  const part = h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 20 ? "शाम" : "रात";
  return `${part} ${h % 12 || 12}:${String(min).padStart(2, "0")} बजे`;
}

export async function generateMetadata({ params }: Params) {
  const m = getMatch((await params).slug);
  if (!m) return {};
  const title = m.titleHi ?? m.title;
  const when = m.date ? formatDateRange(m.date, m.endDate, "hi-IN") : "तारीख़ तय नहीं";
  return pageMeta({
    title: getMatches().filter((x) => x.date)[0]?.id === m.id ? `${title}: वाराणसी स्टेडियम का पहला मैच, ${when}` : `${title}, ${when} – वाराणसी स्टेडियम का मैच`,
    description:
      m.status === "completed" && (m.resultHi ?? m.result)
        ? `वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, गंजारी में ${title}, ${when}। नतीजा: ${m.resultHi ?? m.result}`
        : `वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, गंजारी में ${title}: ${when}। तारीख़, खेल का समय, स्टेडियम कैसे पहुँचें, एंट्री के बारे में क्या पता है और स्कोर कहाँ देखें।`,
    path: `/hi/stadium/matches/${m.slug}/`,
    englishPath: `/stadium/matches/${m.slug}/`,
  });
}

// Hindi twin of /stadium/matches/[slug]/. Reads the same content/matches file.
export default async function HindiMatchPage({ params }: Params) {
  const m = getMatch((await params).slug);
  if (!m) notFound();
  const stadium = getStadium();
  const path = `/hi/stadium/matches/${m.slug}/`;
  const title = m.titleHi ?? m.title;
  const competition = m.competitionHi ?? m.competition;
  const when = m.date ? formatDateRange(m.date, m.endDate, "hi-IN") : "तारीख़ तय नहीं";
  const time = m.date ? startTime(m.date) : null;
  const played = m.status === "completed";
  const first = getMatches().filter((x) => x.date)[0]?.id === m.id;
  const days = m.endDate && m.date ? Math.round((Date.parse(m.endDate) - Date.parse(m.date.slice(0, 10))) / 864e5) + 1 : 1;
  const routes = getRoutes().map((r) => ({ id: r.id, name: r.nameHi ?? r.name, km: r.roadKm ?? roadKmEstimate(r.geo, LANDMARKS.stadium.geo), measured: r.roadKm !== null }));
  const onSale = stadium.ticketStatus === "on-sale";
  const closed = m.entry === "closed-door";
  const result = m.resultHi ?? m.result;

  const faqs = [
    {
      q: played ? `वाराणसी में ${title} मैच कब हुआ और कौन जीता?` : `वाराणसी में ${title} मैच कब है?`,
      a: played
        ? `यह मैच ${when} को वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, गंजारी में खेला गया। ${result ?? ""} यह जानकारी BCCI के मैच सेंटर से है।`
        : `${when}${time ? `, हर दिन खेल ${time} से` : ""}, वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, गंजारी में। यह जानकारी BCCI के मैच सेंटर से है।`,
    },
    ...(first
      ? [{ q: "क्या यह वाराणसी स्टेडियम का पहला मैच है?", a: "हाँ, BCCI ने इस मैदान के लिए जो पहला मैच दर्ज किया है, वह यही है। यह अंडर-19 का घरेलू मैच है, अंतरराष्ट्रीय या IPL मैच नहीं।" }]
      : []),
    {
      q: played ? "क्या आम लोग यह मैच देख सके?" : "क्या टिकट लगेगा? क्या आम लोग मैच देख सकते हैं?",
      a: played && closed
        ? "नहीं। ख़बरों के मुताबिक़ यह मैच बंद दरवाज़ों में हुआ: UPCA के CEO के हवाले से कहा गया था कि बाहरी लोगों को अंदर नहीं आने दिया जाएगा, क्योंकि परिसर में मशीनें और सामान रखा था। कोई टिकट या पास नहीं था।"
        : onSale
        ? `टिकट ${stadium.ticketSeller!.name} पर बिक रहे हैं। सिर्फ़ हमारे टिकट पेज पर दिए आधिकारिक लिंक से ही ख़रीदें।`
        : closed
          ? "नहीं। ख़बरों के मुताबिक़ यह मैच बंद दरवाज़ों में हो रहा है: UPCA के CEO के हवाले से कहा गया है कि बाहरी लोगों को अंदर नहीं आने दिया जाएगा, क्योंकि परिसर में अभी मशीनें और सामान रखा है। कोई टिकट या पास नहीं है, इसलिए किसी को पैसे न दें।"
          : "इस मैच के लिए टिकट बिक्री या आम लोगों की एंट्री की कोई घोषणा नहीं हुई है। टिकट या पास के नाम पर किसी को पैसे न दें। BCCI या UPCA कुछ घोषित करेंगे तो हम यह पेज अपडेट कर देंगे।",
    },
    { q: played ? "पूरा स्कोरकार्ड कहाँ है?" : "स्कोर कहाँ देखें?", a: "BCCI के मैच सेंटर पर, जहाँ इस मैच का आधिकारिक स्कोरकार्ड है। लिंक इसी पेज पर है।" },
  ];

  return (
    <div lang="hi">
      <Container>
        <Breadcrumbs
          items={[
            { name: "होम", path: "/hi/" },
            { name: "स्टेडियम", path: "/hi/stadium/" },
            { name: "मैच", path: "/hi/stadium/matches/" },
            { name: title, path },
          ]}
        />
        <PageIntro
          title={title}
          lead={`${competition}। वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, गंजारी में ${played ? "खेला गया" : "तय"}${first ? ": नए मैदान पर BCCI का दर्ज किया पहला मैच" : ""}।`}
        />

        {!played && (
          <p className="mb-5">
            <MatchEntryBadge match={m} lang="hi" className="!text-[0.9rem]" />
          </p>
        )}
        <QuickAnswers
          title="मैच की जानकारी"
          checked={stadium.lastChecked}
          items={[
            `तारीख़: ${when}${days > 1 ? ` (${days} दिन का मैच)` : ""}`,
            ...(time && !played ? [`खेल शुरू: हर दिन ${time}`] : []),
            `प्रतियोगिता: ${competition}`,
            "जगह: वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम, गंजारी, राजातालाब के पास",
            onSale ? `टिकट: ${stadium.ticketSeller!.name} पर बिक्री जारी` : closed ? `दर्शकों की एंट्री: नहीं, ख़बरों के मुताबिक़ मैच बंद दरवाज़ों में ${played ? "हुआ" : "है"}` : "टिकट और एंट्री: कोई घोषणा नहीं",
            ...(result ? [`नतीजा: ${result}`] : []),
          ]}
        />
        <p className="mt-3 text-sm">
          <a href={m.officialSourceUrl} target="_blank" rel="noopener nofollow" className="underline">
            BCCI पर आधिकारिक मैच पेज और स्कोरकार्ड
          </a>
        </p>
      {(() => {
        const img = getSiteImages();
        return img.stadium ? (
          <div className="mt-8">
            <StadiumImage desktop={img.stadium} mobile={img.stadiumMobile} label="प्रस्तावित डिज़ाइन" className="rounded-[20px]" />
          </div>
        ) : null;
      })()}


        {(result || m.log.length > 0) && (
          <section className="mt-12">
            <SectionHeading>{played ? "नतीजा" : "अब तक का मैच"}</SectionHeading>
            {result && <p className="text-[1.15rem] font-semibold">{result}</p>}
          {(m.summaryHi ?? m.summary) && <p className="mt-3 max-w-[68ch]">{m.summaryHi ?? m.summary}</p>}
          {m.innings.length > 0 && (
            <div className="mt-4 max-w-xl overflow-x-auto">
              <table className="w-full text-left text-[0.95rem]">
                <thead>
                  <tr className="border-b border-border text-sm text-muted">
                    <th className="py-2 pr-4 font-medium">पारी</th>
                    <th className="py-2 pr-4 font-medium">स्कोर</th>
                    <th className="py-2 font-medium">ओवर</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {m.innings.map((i) => (
                    <tr key={i.team}>
                      <td className="py-2 pr-4">{i.teamHi ?? i.team}</td>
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
                      {formatDate(d.date, "hi-IN")}
                    </time>
                    <p>{d.textHi ?? d.text}</p>
                  </li>
                ))}
              </ol>
            )}
            <p className="mt-3 text-sm text-muted">
              स्रोत:{" "}
              <a href={m.officialSourceUrl} target="_blank" rel="noopener nofollow" className="underline">
                BCCI मैच सेंटर
              </a>{" "}
              का आधिकारिक स्कोरकार्ड।
            </p>
          </section>
        )}

        {!played && (
          <section className="mt-12">
            <SectionHeading>क्या आप जाकर मैच देख सकते हैं?</SectionHeading>
            <div className="prose-local max-w-[68ch]">
              {onSale ? (
                <p>
                  टिकट बिक रहे हैं। सिर्फ़ हमारे <Link href="/hi/stadium/tickets/">टिकट पेज</Link> पर दिए आधिकारिक लिंक से ही ख़रीदें।
                </p>
              ) : closed ? (
                <>
                  <p>
                    <strong>नहीं।</strong> ख़बरों के मुताबिक़ यह मैच बंद दरवाज़ों में हो रहा है। UPCA के CEO अंकित चटर्जी के हवाले से कहा गया है
                    कि बाहरी लोग मैच नहीं देख पाएँगे और मीडिया को भी अंदर जाने की अनुमति नहीं होगी, क्योंकि स्टेडियम परिसर में अभी बड़ी
                    मशीनें और सामान रखा है। उन्होंने कहा कि दर्शकों को थोड़ा इंतज़ार करना होगा।
                  </p>
                  <p>
                    इसलिए इस मैच के लिए गंजारी न जाएँ: गेट से लौटा दिया जाएगा।{" "}
                    <strong>कोई टिकट या पास नहीं है, इसलिए किसी को पैसे न दें।</strong> स्कोर ऊपर दिए BCCI मैच सेंटर के लिंक पर देख सकते हैं।
                  </p>
                  {m.entrySource && (
                    <p className="text-sm text-muted">
                      स्रोत:{" "}
                      <a href={m.entrySource.url} target="_blank" rel="noopener nofollow">
                        {m.entrySource.label}
                      </a>
                      । यह एक ख़बर है, UPCA की आधिकारिक सूचना नहीं।
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p>
                    अभी पता नहीं। BCCI या UPCA ने इस मैच के लिए न टिकट बिक्री घोषित की है, न आम लोगों की एंट्री का कोई इंतज़ाम,
                    और स्टेडियम अभी-अभी खुल रहा है। अगर आप गंजारी जाते हैं, तो यह मानकर चलिए कि गेट आम लोगों के लिए बंद मिल सकते हैं।
                  </p>
                  <p>
                    <strong>टिकट या पास के नाम पर किसी को पैसे न दें।</strong> एंट्री खुली तो हम यहाँ और{" "}
                    <Link href="/hi/stadium/tickets/">टिकट पेज</Link> पर आधिकारिक स्रोत के साथ बता देंगे।
                  </p>
                </>
              )}
            </div>
          </section>
        )}

        <section className="mt-12">
          <SectionHeading sub="सिर्फ़ सड़क से। मैप ऐप जितना बताए, उससे पहले निकलिए।" action={{ href: "/hi/stadium/how-to-reach/", label: "रास्ते और निकलने का समय" }}>
            स्टेडियम कैसे पहुँचें
          </SectionHeading>
          <ul className="max-w-xl divide-y divide-border border-y border-border">
            {routes.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between gap-4 py-2.5">
                <span>{r.name}</span>
                <span className="shrink-0 text-muted">
                  {r.measured ? "" : "लगभग "}
                  {Math.round(r.km)} किमी
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">सड़क की दूरी; जहाँ &quot;लगभग&quot; लिखा है, वह अनुमान है।</p>
        </section>

        <StadiumNext current="match" lang="hi" />
        <section className="mt-12" aria-labelledby="faq">
          <SectionHeading id="faq">इस मैच के बारे में सवाल</SectionHeading>
          <FaqList faqs={faqs} checked={stadium.lastChecked} />
        </section>

        <div className="mt-10">
          <ShareWhatsApp text={`${title}, ${when}, वाराणसी स्टेडियम (गंजारी)`} />
        </div>
        <div className="mt-14">
          <AlertCta from="match-hi" />
        </div>
        <JsonLd data={[sportsEventJsonLd(m), webPageJsonLd(path, stadium.lastChecked, "hi-IN")]} />
      </Container>
    </div>
  );
}
