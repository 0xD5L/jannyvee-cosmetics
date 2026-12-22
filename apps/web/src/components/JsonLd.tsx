import { VERIFIED_STORE_FACTS } from "@jannyvee/shared";

/**
 * LocalBusiness JSON-LD containing VERIFIED facts only.
 * Intentionally omits openingHoursSpecification (unconfirmed), aggregateRating,
 * review, foundingDate, priceRange, sameAs, and unverified brand/delivery claims.
 */
export function JsonLd() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://jannyvee-cosmetics.example.com";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: VERIFIED_STORE_FACTS.name,
    url: siteUrl,
    telephone: VERIFIED_STORE_FACTS.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${VERIFIED_STORE_FACTS.addressLine}, ${VERIFIED_STORE_FACTS.neighborhood}`,
      addressLocality: VERIFIED_STORE_FACTS.city,
      addressRegion: VERIFIED_STORE_FACTS.state,
      postalCode: VERIFIED_STORE_FACTS.postalCode,
      addressCountry: VERIFIED_STORE_FACTS.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: VERIFIED_STORE_FACTS.latitude,
      longitude: VERIFIED_STORE_FACTS.longitude,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
