"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";

// Remembered only while the site stays open in this tab, so a visitor is asked once per visit.
// Nothing is saved on the device (see the privacy policy).
let answeredThisVisit: string | null = null;

const QUESTION = "what_did_you_come_for";

/**
 * One question, asked inline on stadium pages (never a pop-up): what did you come looking for?
 * The answer goes to analytics as "poll_answer", and the visitor gets a link to that very thing.
 */
export function QuickPoll({ page, lang = "en", matchHref, hasGhats }: { page: string; lang?: "en" | "hi"; matchHref: string; hasGhats: boolean }) {
  const hi = lang === "hi";
  const s = hi ? "/hi/stadium" : "/stadium";
  const options: { id: string; label: string; href?: string; cta?: string }[] = [
    { id: "match_date", label: hi ? "मैच की तारीख़" : "Match date", href: matchHref, cta: hi ? "मैच की जानकारी देखें" : "See the match details" },
    { id: "tickets", label: hi ? "टिकट" : "Tickets", href: `${s}/tickets/`, cta: hi ? "टिकट की स्थिति देखें" : "See the ticket status" },
    { id: "how_to_reach", label: hi ? "स्टेडियम कैसे पहुँचें" : "How to reach", href: `${s}/how-to-reach/`, cta: hi ? "रास्ते देखें" : "See the routes" },
    { id: "stadium_news", label: hi ? "स्टेडियम की ख़बर / फ़ोटो" : "Stadium news or photos", href: "/stadium/construction-updates/", cta: hi ? "ताज़ा अपडेट देखें" : "See the latest updates" },
    { id: "hotels", label: hi ? "होटल / रुकने की जगह" : "Hotels or a place to stay" },
    { id: "visiting_varanasi", label: hi ? "काशी घूमना (मंदिर, घाट)" : "Visiting Varanasi (temples, ghats)", ...(hasGhats ? { href: "/explore/", cta: hi ? "काशी गाइड देखें" : "Explore the Kashi guide" } : {}) },
    { id: "other", label: hi ? "कुछ और" : "Something else" },
  ];

  const pathname = usePathname();
  const [answer, setAnswer] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  // Already answered on an earlier page of this visit: don't ask again.
  useEffect(() => {
    if (answeredThisVisit) setHidden(true);
  }, []);
  if (hidden) return null;

  const chosen = options.find((o) => o.id === answer);
  return (
    <section aria-label={hi ? "एक छोटा सवाल" : "Quick question"} className="card !bg-[var(--cream)] p-5">
      {!chosen ? (
        <>
          <h2 className="text-[1.1rem] font-semibold">{hi ? "एक छोटा सवाल: आप यहाँ क्या ढूँढने आए थे?" : "Quick question: what did you come here looking for?"}</h2>
          <p className="mt-1 text-sm text-muted">{hi ? "एक टैप। इससे हमें पता चलता है कि आगे क्या जोड़ना है।" : "One tap. It tells us what to add next."}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {options.map((o) => (
              <li key={o.id}>
                <button
                  type="button"
                  onClick={() => {
                    answeredThisVisit = o.id;
                    setAnswer(o.id);
                    track("poll_answer", { question: QUESTION, answer: o.id, page });
                  }}
                  className="min-h-10 rounded-full border border-[var(--border)] bg-[var(--card)] px-3.5 py-1.5 text-sm font-medium hover:border-gold-deep"
                >
                  {o.label}
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p role="status" className="font-semibold">
          {hi ? "धन्यवाद! आपका जवाब दर्ज हो गया।" : "Thanks! Your answer is noted."}{" "}
          {chosen.href && chosen.href !== pathname && (
            <Link href={chosen.href} className="underline underline-offset-4">
              {chosen.cta}
            </Link>
          )}
        </p>
      )}
    </section>
  );
}
