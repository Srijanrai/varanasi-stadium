/**
 * Approximate sunrise and sunset for a place, in minutes after midnight IST.
 * Standard NOAA formula; accurate to within a couple of minutes, which is why the site says "about".
 */
export function sunTimesIST(isoDate: string, lat: number, lon: number): { sunrise: number; sunset: number } {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dayOfYear = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / 864e5) + 1;
  const g = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const rad = Math.PI / 180;
  const hourAngle = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat * rad) * Math.cos(decl)) - Math.tan(lat * rad) * Math.tan(decl)) / rad;
  const IST = 330;
  return { sunrise: 720 - 4 * (lon + hourAngle) - eqTime + IST, sunset: 720 - 4 * (lon - hourAngle) - eqTime + IST };
}

/** 387 -> "6:27 am" */
export function clock(minutes: number) {
  const t = Math.round(minutes);
  const h = Math.floor(t / 60);
  return `${h % 12 || 12}:${String(t % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
