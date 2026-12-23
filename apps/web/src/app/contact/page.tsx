"use client";

import { StoreMapBlock } from "@/components/StoreMapBlock";
import { usePublicSettings } from "@/hooks/usePublicCatalog";
import { ErrorState, LoadingState } from "@jannyvee/ui";
import { AnimatedText, Reveal } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const { settings, loading, error, retry } = usePublicSettings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="border-b border-[#DDD3C6] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
          Directions &amp; Contact
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-[#1E1714] sm:text-5xl">
          <AnimatedText as="span">Find Us</AnimatedText>
        </h1>
        <p className="mt-2 max-w-xl text-sm text-[#5A4D46]">
          Located on Elelenwo Road by Mosque, beside Police Station in
          Rumukrushi, Port Harcourt.
        </p>
      </div>

      <Reveal className="mt-8">
        {loading ? (
          <LoadingState label="Loading contact details…" />
        ) : error ? (
          <ErrorState message={error} onRetry={retry} />
        ) : (
          <StoreMapBlock settings={settings} showInteractiveMap />
        )}
      </Reveal>
    </div>
  );
}
