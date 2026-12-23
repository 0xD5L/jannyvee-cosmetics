"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { formatTelHref } from "@jannyvee/shared";
import {
  buttonClasses,
  EmptyState,
  ErrorState,
  LoadingState,
} from "@jannyvee/ui";
import { CategoryTile } from "@/components/CategoryTile";
import { AnimatedText, FadeRise, Stagger } from "@/components/MotionPrimitives";
import ParticleRays from "@/components/ParticleRays";
import { ProductCard } from "@/components/ProductCard";
import { StoreMapBlock } from "@/components/StoreMapBlock";
import { UiverseButton } from "@/components/UiverseButton";
import {
  usePublicCategories,
  usePublicProducts,
  usePublicSettings,
} from "@/hooks/usePublicCatalog";

export function HomeClient() {
  const { settings } = usePublicSettings();
  const {
    categories,
    loading: catLoading,
    error: catError,
    retry: retryCats,
  } = usePublicCategories();
  const {
    products: featuredProducts,
    loading: prodLoading,
    error: prodError,
    retry: retryProds,
  } = usePublicProducts({ featuredOnly: true, sort: "featured" });

  const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section
        className="relative isolate left-1/2 -mt-16 h-[calc(93vh+4rem)] w-screen -translate-x-1/2 overflow-hidden border-b border-border bg-espresso px-4 py-10 text-espresso-foreground md:py-16"
        aria-labelledby="hero-heading"
      >
        <ParticleRays
          className="absolute inset-0 z-0"
          style={{ width: "100%", height: "100%" }}
          color="#33d9a1"
          particleColor="#ffe597"
          angle={-38}
          spread={2.5}
          particleCount={3500}
          sparkle={1}
          rippleStrength={1}
          intro
          intensity={0.9}
          length={1.35}
          originX={0.79}
          rayCount={22}
          particleSize={1.7}
          speed={0.7}
          hoverRadius={0.16}
          rippleSpeed={1}
          introDuration={1}
          lightMode={false}
        />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7 fixed bottom-17 left-17">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B2F]">
              Rumukrushi · Port Harcourt
            </p>
            <h1
              id="hero-heading"
              className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-espresso-foreground sm:text-5xl lg:text-6xl"
            >
              <AnimatedText as="span" split="word">{settings.storeName}</AnimatedText>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-espresso-foreground/80">
              Your local cosmetics store on Elelenwo Road by Mosque, beside
              Police Station. Browse our catalogue preview below, build your
              bag, and reach out directly to confirm stock and pickup.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <UiverseButton className="-mt-1" href="/shop">
                Browse Catalogue
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </UiverseButton>
              <a
                href={formatTelHref(settings.phone)}
                className={buttonClasses({ variant: "secondary", size: "lg" })}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {settings.phone}
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-espresso-foreground/70">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {settings.addressLine}, {settings.city} {settings.postalCode}
              </span>
            </p>
          </div>

          {/* <div className="md:col-span-5">
            <div className="grid grid-cols-2 gap-3 rounded-xl border border-white/20 bg-white/10 p-3 backdrop-blur-sm">
              <div className="md:col-span-5">
                <Product3D brandName="JANNYVEE" productName="DAILY CLEANSER" />
              </div>
            </div>
            <p className="mt-2 text-center text-[11px] uppercase tracking-wider text-espresso-foreground/70">
              Placeholder visuals — replace with real store photos
            </p>
          </div> */}
        </div>
      </section>

      {/* Categories */}
      <FadeRise>
        <section
          className="border-t border-[#DDD3C6] py-12"
          aria-labelledby="categories-heading"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
                Browse by shelf
              </p>
              <h2
                id="categories-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#1E1714] sm:text-4xl"
              >
                Categories
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-[#9E472A] hover:text-[#7F361E]"
            >
              View all items →
            </Link>
          </div>

          <div className="mt-6">
            {catLoading ? (
              <LoadingState label="Loading categories…" />
            ) : catError ? (
              <ErrorState message={catError} onRetry={retryCats} />
            ) : categories.length === 0 ? (
              <EmptyState
                title="No categories published yet"
                description="Categories added in the admin dashboard will appear here."
              />
            ) : (
              <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  <CategoryTile key={category.id} category={category} />
                ))}
              </Stagger>
            )}
          </div>
        </section>
      </FadeRise>

      {/* Featured Products */}
      <FadeRise>
        <section
          className="border-t border-[#DDD3C6] py-12"
          aria-labelledby="featured-heading"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
                Catalogue preview
              </p>
              <h2
                id="featured-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#1E1714] sm:text-4xl"
              >
                Featured Items
              </h2>
              <p className="mt-1 text-xs text-[#5A4D46]">
                Items and NGN prices below are clearly labelled placeholders
                until live store inventory is entered.
              </p>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-[#9E472A] hover:text-[#7F361E]"
            >
              Shop full list →
            </Link>
          </div>

          <div className="mt-6">
            {prodLoading ? (
              <LoadingState label="Loading featured items…" />
            ) : prodError ? (
              <ErrorState message={prodError} onRetry={retryProds} />
            ) : featuredProducts.length === 0 ? (
              <EmptyState
                title="No featured products yet"
                description="Mark published products as featured in the admin dashboard to highlight them here."
              />
            ) : (
              <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.slice(0, 6).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryName={categoryNameById.get(product.categoryId)}
                  />
                ))}
              </Stagger>
            )}
          </div>
        </section>
      </FadeRise>

      {/* Visit / Contact Block */}
      <FadeRise>
        <section
          className="border-t border-[#DDD3C6] py-12"
          aria-label="Visit and contact"
        >
          <StoreMapBlock settings={settings} showInteractiveMap />
        </section>
      </FadeRise>
    </div>
  );
}
