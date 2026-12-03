import type { Match } from "@/lib/schema/listing";

/** Whether the public can attend a match: the first thing a visitor wants to know. */
export const ENTRY_TEXT = {
  "closed-door": { en: "Closed-door: no public entry", hi: "बंद दरवाज़ों में: दर्शकों की एंट्री नहीं", tone: "danger" },
  tickets: { en: "Tickets on sale", hi: "टिकट बिक रहे हैं", tone: "ok" },
  open: { en: "Open to the public", hi: "दर्शकों के लिए खुला", tone: "ok" },
  "not-announced": { en: "Public entry: not announced", hi: "दर्शकों की एंट्री: घोषित नहीं", tone: "muted" },
} as const;

const TONE = {
  danger: "border-danger text-danger",
  ok: "border-ok text-ok",
  muted: "border-border text-muted",
};

export function MatchEntryBadge({ match, lang = "en", className = "" }: { match: Match; lang?: "en" | "hi"; className?: string }) {
  if (match.status === "completed") return null;
  const t = ENTRY_TEXT[match.entry];
  return <span className={`chip border font-semibold ${TONE[t.tone]} ${className}`}>{t[lang]}</span>;
}
