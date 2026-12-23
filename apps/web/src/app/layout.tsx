import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { VERIFIED_STORE_FACTS } from "@jannyvee/shared";
import { JsonLd } from "@/components/JsonLd";
import { Providers } from "@/components/Providers";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PageTransition } from "@/components/MotionPrimitives";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://jannyvee-cosmetics.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${VERIFIED_STORE_FACTS.name} — Rumukrushi, Port Harcourt`,
    template: `%s | ${VERIFIED_STORE_FACTS.name}`,
  },
  description: `Cosmetics store at ${VERIFIED_STORE_FACTS.addressLine}, ${VERIFIED_STORE_FACTS.neighborhood}, ${VERIFIED_STORE_FACTS.city}, ${VERIFIED_STORE_FACTS.state}. Call ${VERIFIED_STORE_FACTS.phone}.`,
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: VERIFIED_STORE_FACTS.name,
    title: `${VERIFIED_STORE_FACTS.name} — Rumukrushi, Port Harcourt`,
    description: `Browse the catalogue and visit ${VERIFIED_STORE_FACTS.name} on Elelenwo Road, Rumukrushi, Port Harcourt.`,
    url: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#0f0c08] text-[#1E1714] antialiased">
        <JsonLd />
        <Providers>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
