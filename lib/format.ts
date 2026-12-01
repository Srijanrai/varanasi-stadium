export function formatDate(iso: string, locale: "en-IN" | "hi-IN" = "en-IN") {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00+05:30`);
  return d.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

/** "3–6 Dec 2026" for a multi-day match, or a single date. Same-month ranges only shorten; others show both dates. */
export function formatDateRange(startIso: string, endIso?: string, locale: "en-IN" | "hi-IN" = "en-IN") {
  if (!endIso || endIso.slice(0, 10) === startIso.slice(0, 10)) return formatDate(startIso, locale);
  if (startIso.slice(0, 7) !== endIso.slice(0, 7)) return `${formatDate(startIso, locale)} – ${formatDate(endIso, locale)}`;
  return `${Number(startIso.slice(8, 10))}–${formatDate(endIso, locale)}`;
}

export function formatPriceRange(min?: number, max?: number) {
  if (!min && !max) return null;
  const f = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  if (min && max) return `${f(min)}–${f(max)}`;
  return min ? `from ${f(min)}` : `up to ${f(max!)}`;
}

export function telHref(phone: string) {
  return `tel:${phone}`;
}

export function whatsappHref(phone: string, text?: string) {
  const n = phone.replace(/\D/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function directionsHref(geo: { lat: number; lng: number }) {
  return `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lng}`;
}

export function whatsappShareHref(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
