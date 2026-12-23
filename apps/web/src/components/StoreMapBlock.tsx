"use client";

import { useState } from "react";
import { MapPin, Navigation, Phone, MessageCircle } from "lucide-react";
import {
  formatTelHref,
  formatWhatsAppHref,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsPlaceUrl,
  type PublicSettings,
} from "@jannyvee/shared";
import { buttonClasses } from "@jannyvee/ui";
import { Reveal } from "@/components/MotionPrimitives";

export function StoreMapBlock({
  settings,
  showInteractiveMap = true,
}: {
  settings: PublicSettings;
  showInteractiveMap?: boolean;
}) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const directionsUrl = getGoogleMapsDirectionsUrl(
    settings.latitude,
    settings.longitude
  );
  const placeUrl = getGoogleMapsPlaceUrl(settings.latitude, settings.longitude);
  const telHref = formatTelHref(settings.phone);
  const waHref = formatWhatsAppHref(
    settings.whatsappNumber,
    `Hello ${settings.storeName}, I have a question about products in store.`
  );

  // Lightweight OpenStreetMap embed loaded ONLY when user clicks to save mobile data.
  const bboxPad = 0.008;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    settings.longitude - bboxPad
  }%2C${settings.latitude - bboxPad}%2C${settings.longitude + bboxPad}%2C${
    settings.latitude + bboxPad
  }&layer=mapnik&marker=${settings.latitude}%2C${settings.longitude}`;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Reveal className="flex flex-col justify-between rounded-lg border border-[#DDD3C6] bg-white p-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
            Visit the Store
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#1E1714]">
            {settings.storeName}
          </h2>
          <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-[#3E342E]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E472A]" aria-hidden="true" />
            <span>
              {settings.addressLine}, {settings.city} {settings.postalCode},{" "}
              {settings.state}, {settings.country}
            </span>
          </p>
          <p className="mt-2 pl-6 font-mono text-xs text-[#5A4D46]">
            {settings.latitude.toFixed(6)}, {settings.longitude.toFixed(6)}
          </p>
          <p className="mt-4 rounded-md border border-[#E5DDD2] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#5A4D46]">
            {settings.hoursConfirmed ? (
              <span>
                <strong className="text-[#1E1714]">Opening hours:</strong>{" "}
                {settings.hoursLabel}
              </span>
            ) : (
              <span>
                <strong className="text-[#1E1714]">Opening hours:</strong> Not
                yet confirmed by the store. Google Maps currently lists &ldquo;
                {settings.hoursLabel}&rdquo; — please call ahead to confirm.
              </span>
            )}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <a href={telHref} className={buttonClasses({ variant: "primary" })}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {settings.phone}
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses({ variant: "outline" })}
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Get Directions
          </a>
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: "outline" })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp{settings.whatsappConfirmed ? "" : " (confirm #)"}
            </a>
          ) : null}
        </div>
        {!settings.whatsappConfirmed ? (
          <p className="mt-2 text-xs text-[#7A4900]">
            WhatsApp availability on {settings.whatsappNumber} has not yet been
            confirmed.
          </p>
        ) : null}
      </Reveal>

      {showInteractiveMap ? (
        <Reveal className="overflow-hidden rounded-lg border border-[#DDD3C6] bg-[#F1EBE1]">
          {mapLoaded ? (
            <iframe
              title={`Map showing ${settings.storeName} in Rumukrushi, Port Harcourt`}
              src={osmEmbedUrl}
              className="h-72 w-full border-0 lg:h-full lg:min-h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-72 flex-col items-center justify-center p-6 text-center lg:h-full lg:min-h-80">
              <MapPin className="h-8 w-8 text-[#9E472A]" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl font-semibold text-[#1E1714]">
                Rumukrushi, Port Harcourt
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#5A4D46]">
                Elelenwo Road by Mosque, beside Police Station. Interactive map
                loads on tap to keep data usage light.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className={buttonClasses({ variant: "secondary", size: "sm" })}
                >
                  Load interactive map
                </button>
                <a
                  href={placeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClasses({ variant: "outline", size: "sm" })}
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          )}
        </Reveal>
      ) : null}
    </div>
  );
}
