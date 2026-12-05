import type { ListingWithDistances } from "../data/listings";
import type { Match } from "../schema/listing";
import { SITE, absoluteUrl } from "../site";
import { getCategoryByType } from "../categories";

type Json = Record<string, unknown>;

/**
 * Every field Google's Events report asks for. An event must either carry each one or name it in `omitted`
 * with the reason, so a missing field is always a decision and never an oversight. Fails the build otherwise.
 */
const EVENT_FIELDS = ["name", "startDate", "endDate", "location", "description", "image", "eventStatus", "organizer", "performer", "offers"] as const;
type EventField = (typeof EVENT_FIELDS)[number];
function checkedEvent(event: Json, omitted: Partial<Record<EventField, string>> = {}): Json {
  const empty = (v: unknown) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
  const missing = EVENT_FIELDS.filter((f) => empty(event[f]) && !omitted[f]);
  if (missing.length)
    throw new Error(`Event markup for "${String(event.name)}" is missing: ${missing.join(", ")}. Add the field, or list it as omitted with a reason in lib/seo/jsonld.ts.`);
  return event;
}

export function listingUrl(l: { type: ListingWithDistances["type"]; slug: string }) {
  return `/${getCategoryByType(l.type).path}/${l.slug}/`;
}

const SCHEMA_TYPE: Record<ListingWithDistances["type"], string> = {
  hotel: "Hotel",
  hospital: "Hospital",
  temple: "HinduTemple",
  ghat: "TouristAttraction",
  transport: "Place",
};

const TRANSPORT_TYPE: Record<string, string> = {
  railway: "TrainStation",
  airport: "Airport",
  bus: "BusStation",
};

export function organizationJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
  };
}

export function websiteJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    inLanguage: ["en-IN", "hi-IN"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function listingJsonLd(l: ListingWithDistances): Json {
  const type = l.type === "transport" ? (TRANSPORT_TYPE[l.mode] ?? "Place") : SCHEMA_TYPE[l.type];
  const base: Json = {
    "@context": "https://schema.org",
    "@type": type,
    name: l.name,
    ...(l.nameHi ? { alternateName: l.nameHi } : {}),
    description: l.summary,
    url: absoluteUrl(listingUrl(l)),
    address: {
      "@type": "PostalAddress",
      streetAddress: l.address,
      addressLocality: "Varanasi",
      addressRegion: "Uttar Pradesh",
      postalCode: l.pincode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", latitude: l.geo.lat, longitude: l.geo.lng },
    ...(l.phone.length ? { telephone: l.phone[0] } : {}),
    ...(l.website ? { sameAs: [l.website] } : {}),
    ...(l.photos.length ? { image: l.photos.map((p) => absoluteUrl(p.src)) } : {}),
  };
  // Never add aggregateRating/review here — self-made ratings get penalised.
  if (l.type === "hotel") {
    if (l.priceMin && l.priceMax) base.priceRange = `₹${l.priceMin}–₹${l.priceMax}`;
    if (l.amenities.length)
      base.amenityFeature = l.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true }));
    if (l.checkIn) base.checkinTime = l.checkIn;
    if (l.checkOut) base.checkoutTime = l.checkOut;
  }
  if (l.type === "hospital" && l.specialties.length) base.medicalSpecialty = l.specialties;
  return base;
}

export function itemListJsonLd(name: string, items: ListingWithDistances[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(listingUrl(l)) })),
  };
}

export function stadiumJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "StadiumOrArena",
    name: "Varanasi International Cricket Stadium",
    alternateName: ["Ganjari Stadium", "Ganjari Cricket Stadium", "Varanasi Cricket Stadium", "वाराणसी अंतरराष्ट्रीय क्रिकेट स्टेडियम", "गंजारी स्टेडियम"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ganjari, Rajatalab, Varanasi",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    maximumAttendeeCapacity: 30000,
  };
}

/** Declares when a page's facts last changed. AI answer engines weigh this for "when / is it open" questions. */
export function webPageJsonLd(path: string, dateModified: string, inLanguage: "en-IN" | "hi-IN" = "en-IN"): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: absoluteUrl(path),
    inLanguage,
    dateModified,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.url },
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function sportsEventJsonLd(m: Match): Json {
  return checkedEvent({
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: m.title,
    startDate: m.date,
    endDate: m.endDate ?? m.date?.slice(0, 10),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "StadiumOrArena",
      name: "Varanasi International Cricket Stadium",
      address: { "@type": "PostalAddress", addressLocality: "Ganjari, Varanasi", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
    },
    url: m.officialSourceUrl,
    description: `${m.title}, ${m.competition}, at the Varanasi International Cricket Stadium, Ganjari.`,
    image: [absoluteUrl("/opengraph-image")],
    // BCCI runs the domestic competitions and publishes the fixture we link to.
    organizer: { "@type": "SportsOrganization", name: "Board of Control for Cricket in India (BCCI)", url: "https://www.bcci.tv" },
    ...(m.teams.length
      ? {
          competitor: m.teams.map((t) => ({ "@type": "SportsTeam", name: t })),
          performer: m.teams.map((t) => ({ "@type": "SportsTeam", name: t })),
        }
      : {}),
  }, { offers: "ticket details are added only once an official sale exists" });
}

export function articleJsonLd(p: { title: string; summary: string; publishedAt: string; updatedAt: string; author: string; photos?: { src: string }[] }, path: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.summary,
    datePublished: p.publishedAt,
    dateModified: p.updatedAt,
    author: { "@type": "Person", name: p.author },
    publisher: { "@type": "Organization", name: SITE.name },
    mainEntityOfPage: absoluteUrl(path),
    ...(p.photos?.length ? { image: p.photos.map((x) => absoluteUrl(x.src)) } : {}),
  };
}

/** A festival as a schema.org Event, held in Varanasi. Free to attend, in person. */
export function eventJsonLd(
  e: { name: string; startDate: string; endDate?: string },
  p: { summary: string; photos?: { src: string }[] },
  path: string,
  placeName?: string,
): Json {
  return checkedEvent({
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.name,
    description: p.summary,
    startDate: e.startDate,
    endDate: e.endDate ?? e.startDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    isAccessibleForFree: true,
    // Public festivals on the ghats: no ticket, so the "offer" is free entry.
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR", availability: "https://schema.org/InStock", url: absoluteUrl(path) },
    location: {
      "@type": "Place",
      name: placeName ? `${placeName}, Varanasi` : "Varanasi",
      address: { "@type": "PostalAddress", addressLocality: "Varanasi", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
    },
    url: absoluteUrl(path),
    ...(p.photos?.length ? { image: p.photos.map((x) => absoluteUrl(x.src)) } : {}),
   }, { organizer: "a public religious festival has no organiser", performer: "a public religious festival has no performers" });
}
