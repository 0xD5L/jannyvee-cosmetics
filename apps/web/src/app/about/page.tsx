"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { formatTelHref, getGoogleMapsDirectionsUrl } from "@jannyvee/shared";
import { buttonClasses } from "@jannyvee/ui";
import { usePublicSettings } from "@/hooks/usePublicCatalog";
import { AnimatedText, Reveal } from "@/components/MotionPrimitives";

export default function AboutPage() {
  const { settings } = usePublicSettings();
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.latitude,
    settings.longitude
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
        About
      </p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-[#1E1714] sm:text-5xl">
        <AnimatedText as="span">{settings.storeName}</AnimatedText>
      </h1>

      <Reveal className="mt-6 rounded-lg border border-[#DDD3C6] bg-white p-6">
        <h2 className="font-display text-2xl font-semibold text-[#1E1714]">
          Verified Store Details
        </h2>
        <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C6B2F]">
              Category
            </dt>
            <dd className="mt-1 capitalize text-[#1E1714]">{settings.category}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C6B2F]">
              Phone
            </dt>
            <dd className="mt-1">
              <a
                href={formatTelHref(settings.phone)}
                className="font-medium text-[#9E472A] hover:underline"
              >
                {settings.phone}
              </a>
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C6B2F]">
              Address
            </dt>
            <dd className="mt-1 flex items-start gap-2 text-[#1E1714]">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]"
                aria-hidden="true"
              />
              <span>
                {settings.addressLine}, {settings.city} {settings.postalCode},{" "}
                {settings.state}, {settings.country}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C6B2F]">
              Coordinates
            </dt>
            <dd className="mt-1 font-mono text-xs text-[#5A4D46]">
              {settings.latitude.toFixed(7)}, {settings.longitude.toFixed(7)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#8C6B2F]">
              Opening Hours
            </dt>
            <dd className="mt-1 text-[#5A4D46]">
              {settings.hoursConfirmed
                ? settings.hoursLabel
                : `Unconfirmed (listed online as "${settings.hoursLabel}"). Please call to confirm.`}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={formatTelHref(settings.phone)} className={buttonClasses({ variant: "primary" })}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Store
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "outline" })}
          >
            Open in Google Maps
          </a>
          <Link href="/shop" className={buttonClasses({ variant: "ghost" })}>
            Browse Catalogue →
          </Link>
        </div>
      </Reveal>

      {/* Clearly marked placeholder slots — no invented claims */}
      <Reveal className="mt-6 rounded-lg border border-dashed border-[#B9AC9C] bg-[#FAF7F2] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
          Placeholder — Store Information To Be Supplied
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#5A4D46]">
          No founding year, owner story, brand stock list, awards, customer
          reviews, or delivery terms have been added here because those facts
          have not been verified by the store owner. Replace this block once the
          owner confirms the exact details they want published.
        </p>
      </Reveal>
    </div>
  );
}
