import "server-only";
import { getListings } from "./listings";
import { getArea } from "./content";
import { listingUrl } from "../seo/jsonld";
import { getCategoryByType } from "../categories";

export type SearchItem = { title: string; sub: string; href: string; kind: string; keywords: string };

const PAGES: SearchItem[] = [
  { title: "Stadium guide", sub: "Status, facts and FAQs", href: "/stadium/", kind: "stadium", keywords: "ganjari rajatalab cricket stadium" },
  { title: "How to reach the stadium", sub: "Routes, timings, leave-by planner", href: "/stadium/how-to-reach/", kind: "stadium", keywords: "route cab auto distance planner" },
  { title: "Tickets", sub: "Are tickets on sale?", href: "/stadium/tickets/", kind: "stadium", keywords: "ticket booking scam price" },
  { title: "Seating, gates & parking", sub: "Capacity, entry gates, parking, facilities", href: "/stadium/seating-gates-parking/", kind: "stadium", keywords: "seating capacity seats stands gate entry parking corporate box floodlights pitch facilities" },
  { title: "WPL 2027 in Varanasi?", sub: "No: Vadodara and Mumbai host it", href: "/stadium/wpl-2027/", kind: "stadium", keywords: "wpl women premier league 2027 ipl venue" },
  { title: "Matches", sub: "Officially announced fixtures", href: "/stadium/matches/", kind: "stadium", keywords: "ipl wpl ranji schedule fixture" },
  { title: "Construction updates", sub: "Progress, with sources", href: "/stadium/construction-updates/", kind: "stadium", keywords: "progress opening date" },
];

/** Small index shipped to the browser for instant search. */
export function getSearchIndex(): SearchItem[] {
  const listings = getListings().map((l) => ({
    title: l.name,
    sub: `${getCategoryByType(l.type).singular} • ${getArea(l.area)?.name ?? "Varanasi"}`,
    href: listingUrl(l),
    kind: l.type,
    keywords: [l.nameHi, l.area, ...l.tags].filter(Boolean).join(" "),
  }));
  return [...PAGES, ...listings];
}
