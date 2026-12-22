import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://jannyvee-cosmetics.example.com";
  const lastModified = new Date("2026-01-01T00:00:00.000Z");

  return [
    { url: `${siteUrl}/`, lastModified, priority: 1 },
    { url: `${siteUrl}/shop/`, lastModified, priority: 0.9 },
    { url: `${siteUrl}/about/`, lastModified, priority: 0.6 },
    { url: `${siteUrl}/contact/`, lastModified, priority: 0.8 },
  ];
}
