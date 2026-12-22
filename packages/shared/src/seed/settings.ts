import type { PublicSettings } from "../types/settings";
import { VERIFIED_STORE_FACTS } from "./store-facts";

export const SEED_SETTINGS: PublicSettings = {
  storeName: VERIFIED_STORE_FACTS.name,
  category: VERIFIED_STORE_FACTS.category,
  addressLine: `${VERIFIED_STORE_FACTS.addressLine}, ${VERIFIED_STORE_FACTS.neighborhood}`,
  city: VERIFIED_STORE_FACTS.city,
  postalCode: VERIFIED_STORE_FACTS.postalCode,
  state: VERIFIED_STORE_FACTS.state,
  country: VERIFIED_STORE_FACTS.country,
  countryCode: VERIFIED_STORE_FACTS.countryCode,
  latitude: VERIFIED_STORE_FACTS.latitude,
  longitude: VERIFIED_STORE_FACTS.longitude,
  phone: VERIFIED_STORE_FACTS.phone,
  // Placeholder defaulting to the store phone until WhatsApp registration is confirmed.
  whatsappNumber: VERIFIED_STORE_FACTS.phone,
  whatsappConfirmed: false,
  // Listed on Google Maps; unconfirmed so it is never headlined.
  hoursLabel: VERIFIED_STORE_FACTS.unconfirmedHoursLabel,
  hoursConfirmed: false,
  currency: "NGN",
  lowStockDefault: 5,
  updatedAt: "2026-01-01T09:00:00.000Z",
};
