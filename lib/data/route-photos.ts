import { getListing } from "./listings";
import type { Photo } from "@/lib/schema/listing";

/** The listing whose first photo illustrates each stadium route's starting point. */
const ROUTE_PLACES: Record<string, ["transport" | "ghat", string]> = {
  cantt: ["transport", "varanasi-cantt-station"],
  "banaras-station": ["transport", "banaras-station"],
  airport: ["transport", "varanasi-airport"],
  ghats: ["ghat", "dashashwamedh-ghat"],
  assi: ["ghat", "assi-ghat"],
};

export function routePhoto(routeId: string): Photo | undefined {
  const place = ROUTE_PLACES[routeId];
  return place ? getListing(place[0], place[1])?.photos[0] : undefined;
}
