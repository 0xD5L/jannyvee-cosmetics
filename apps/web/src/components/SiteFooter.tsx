"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import {
  formatTelHref,
  getGoogleMapsDirectionsUrl,
} from "@jannyvee/shared";
import { usePublicSettings } from "@/hooks/usePublicCatalog";
import { Reveal, Stagger } from "@/components/MotionPrimitives";

export function SiteFooter() {
  const { settings } = usePublicSettings();
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.latitude,
    settings.longitude
  );

  return (
    <footer className="mt-16 border-t border-[#DDD3C6] bg-[#1E1714] text-[#F1EBE1]">
      <Stagger className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <Reveal>
          <p className="font-display text-2xl font-semibold text-[#FAF7F2]">
            {settings.storeName}
          </p>
          <p className="mt-2 text-sm text-[#CFC3B6]">
            Cosmetics store in {settings.city}, {settings.state}, {settings.country}.
          </p>
          <p className="mt-3 inline-block rounded border border-[#5A4D46] px-2.5 py-1 text-xs text-[#E3D8CB]">
            Sample catalogue uses labelled placeholders
          </p>
        </Reveal>

        <Reveal>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B47C]">
            Visit &amp; Call
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#E8DFD5]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B47C]" aria-hidden="true" />
              <span>
                {settings.addressLine}, {settings.city} {settings.postalCode},{" "}
                {settings.state}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D8B47C]" aria-hidden="true" />
              <a
                href={formatTelHref(settings.phone)}
                className="underline decoration-[#8C6B2F] underline-offset-4 hover:text-white"
              >
                {settings.phone}
              </a>
            </li>
            <li className="pt-1">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium uppercase tracking-wider text-[#D8B47C] hover:text-white"
              >
                Open directions in Google Maps →
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-[#B9AC9C]">
            {settings.hoursConfirmed
              ? `Hours: ${settings.hoursLabel}`
              : "Hours unconfirmed — please call before visiting late."}
          </p>
        </Reveal>

        <Reveal>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B47C]">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[#E8DFD5]">
            <li>
              <Link href="/shop" className="hover:text-white">
                Shop Catalogue
              </Link>
            </li>
            <li>
              <Link href="/bag" className="hover:text-white">
                Your Bag &amp; WhatsApp Order
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About the Store
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact &amp; Map
              </Link>
            </li>
          </ul>
        </Reveal>
      </Stagger>

      <Reveal className="border-t border-[#352A25] px-4 py-4 text-center text-xs text-[#B9AC9C]">
        © {new Date().getFullYear()} {settings.storeName}. Orders are confirmed directly
        with the store — no online card payment is collected on this site.
      </Reveal>
    </footer>
  );
}
