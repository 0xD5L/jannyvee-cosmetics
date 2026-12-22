/**
 * Verified store facts from Google Maps listing ONLY.
 * Do NOT add invented reviews, ratings, awards, founding year, owner story,
 * brands stocked, or delivery terms here.
 */
export const VERIFIED_STORE_FACTS = {
  name: "Jannyvee Cosmetics Store",
  category: "cosmetics store",
  addressLine: "Elelenwo Road by Mosque, beside Police Station",
  neighborhood: "Rumukrushi",
  city: "Port Harcourt",
  postalCode: "500102",
  state: "Rivers",
  country: "Nigeria",
  countryCode: "NG",
  phone: "+234 816 278 6216",
  latitude: 4.8515074,
  longitude: 7.0606188,
  /** Listed on Google Maps as "24 hours, daily" — explicitly UNCONFIRMED. */
  unconfirmedHoursLabel: "24 hours, daily",
} as const;

export function formatFullAddress(facts: {
  addressLine: string;
  city: string;
  postalCode: string;
  state: string;
  country: string;
}): string {
  return `${facts.addressLine}, Rumukrushi, ${facts.city} ${facts.postalCode}, ${facts.state}, ${facts.country}`;
}

export function getGoogleMapsDirectionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export function getGoogleMapsPlaceUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
