export interface PublicSettings {
  storeName: string;
  category: string;
  addressLine: string;
  city: string;
  postalCode: string;
  state: string;
  country: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  /** Verified store phone from Google Maps listing. */
  phone: string;
  /** Configurable WhatsApp number. May match phone only after owner confirmation. */
  whatsappNumber: string;
  /** Must remain false until the store confirms this number is active on WhatsApp. */
  whatsappConfirmed: boolean;
  /** Listed hours from Google Maps; kept unheadlined and editable while unconfirmed. */
  hoursLabel: string;
  /** Must remain false until the store confirms actual opening hours. */
  hoursConfirmed: boolean;
  currency: "NGN";
  lowStockDefault: number;
  updatedAt: string;
}

export type UpdatePublicSettingsInput = Partial<
  Omit<PublicSettings, "currency" | "updatedAt">
>;
