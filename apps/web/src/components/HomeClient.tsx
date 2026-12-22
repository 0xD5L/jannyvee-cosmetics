"use client";

import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { formatTelHref } from "@jannyvee/shared";
import {
  buttonClasses,
  EmptyState,
  ErrorState,
  ImageFrame,
  LoadingState,
} from "@jannyvee/ui";
import { CategoryTile } from "@/components/CategoryTile";
import { FadeRise } from "@/components/MotionPrimitives";
import { ProductCard } from "@/components/ProductCard";
import { StoreMapBlock } from "@/components/StoreMapBlock";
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
      <section className="grid gap-8 py-10 md:grid-cols-12 md:items-center md:py-16">
        <div className="md:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8C6B2F]">
            Rumukrushi · Port Harcourt
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.06] tracking-tight text-[#1E1714] sm:text-5xl lg:text-6xl">
            {settings.storeName}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4D46]">
            Your local cosmetics store on Elelenwo Road by Mosque, beside Police
            Station. Browse our catalogue preview below, build your bag, and
            reach out directly to confirm stock and pickup.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/shop"
              className={buttonClasses({ variant: "primary", size: "lg" })}
            >
              Browse Catalogue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={formatTelHref(settings.phone)}
              className={buttonClasses({ variant: "outline", size: "lg" })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {settings.phone}
            </a>
          </div>

          <p className="mt-5 flex items-center gap-2 text-xs text-[#5A4D46]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#9E472A]" aria-hidden="true" />
            <span>
              {settings.addressLine}, {settings.city} {settings.postalCode}
            </span>
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#DDD3C6] bg-[#F1EBE1] p-3">
            <ImageFrame
              src="/placeholders/skincare-cleanser.svg"
              alt="Placeholder skincare product illustration"
              aspect="portrait"
              priority
            />
            <div className="pt-6">
              <ImageFrame
                src="/placeholders/makeup-lip.svg"
                alt="Placeholder makeup product illustration"
                aspect="portrait"
                priority
              />
            </div>
          </div>
          <p className="mt-2 text-center text-[11px] uppercase tracking-wider text-[#786A62]">
            Placeholder visuals — replace with real store photos
          </p>
        </div>
      </section>

      {/* Categories */}
      <FadeRise>
        <section className="border-t border-[#DDD3C6] py-12" aria-labelledby="categories-heading">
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
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  <CategoryTile key={category.id} category={category} />
                ))}
              </div>
            )}
          </div>
        </section>
      </FadeRise>

      {/* Featured Products */}
      <FadeRise>
        <section className="border-t border-[#DDD3C6] py-12" aria-labelledby="featured-heading">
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
                Items and NGN prices below are clearly labelled placeholders until
                live store inventory is entered.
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.slice(0, 6).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    categoryName={categoryNameById.get(product.categoryId)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </FadeRise>

      {/* Visit / Contact Block */}
      <FadeRise>
        <section className="border-t border-[#DDD3C6] py-12" aria-label="Visit and contact">
          <StoreMapBlock settings={settings} showInteractiveMap />
        </section>
      </FadeRise>
    </div>
  );
}
