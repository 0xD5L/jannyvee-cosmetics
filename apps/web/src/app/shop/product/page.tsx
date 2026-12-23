"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, Minus, Plus, Phone } from "lucide-react";
import {
  formatTelHref,
  getStockLevel,
  type Product,
} from "@jannyvee/shared";
import {
  Badge,
  Button,
  buttonClasses,
  EmptyState,
  ErrorState,
  ImageFrame,
  LoadingState,
  PriceTag,
} from "@jannyvee/ui";
import { getRepositories } from "@/lib/data";
import {
  usePublicCategories,
  usePublicSettings,
} from "@/hooks/usePublicCatalog";
import { useBagStore } from "@/store/bag-store";
import { AnimatedText, Reveal } from "@/components/MotionPrimitives";

function ProductDetailContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") ?? "";

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [attempt, setAttempt] = useState(0);

  const { categories } = usePublicCategories();
  const { settings } = usePublicSettings();
  const addItem = useBagStore((state) => state.addItem);

  useEffect(() => {
    if (!slug) {
      setProduct(null);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);
    setError(null);
    setActiveImgIdx(0);
    setQuantity(1);

    getRepositories()
      .products.getBySlug(slug)
      .then((found) => {
        if (!active) return;
        setProduct(found);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(
          err instanceof Error ? err.message : "Could not load this product."
        );
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, attempt]);

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <LoadingState label="Loading product details…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ErrorState
          message={error}
          onRetry={() => setAttempt((n) => n + 1)}
        />
      </div>
    );
  }

  if (!slug || !product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <EmptyState
          title="Product not found"
          description="This item may be archived, unpublished, or the link may be outdated."
          action={
            <Link
              href="/shop"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              Back to Shop
            </Link>
          }
        />
      </div>
    );
  }

  const category = categories.find((c) => c.id === product.categoryId);
  const stockLevel = getStockLevel(product);
  const activeImage = product.images[activeImgIdx] ?? product.images[0];

  const handleAdd = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        priceNgn: product.priceNgn,
        imageUrl: activeImage?.url,
        imageAlt: activeImage?.alt ?? product.name,
        maxStock: product.stockQty,
        isPlaceholder: product.isPlaceholder,
      },
      quantity
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5A4D46] hover:text-[#9E472A]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-12">
        {/* Images */}
        <div className="md:col-span-6">
          <ImageFrame
            src={activeImage?.url}
            alt={activeImage?.alt ?? product.name}
            aspect="portrait"
            priority
          />
          {product.images.length > 1 ? (
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`w-16 shrink-0 rounded-md border-2 p-0.5 cursor-pointer ${
                    idx === activeImgIdx
                      ? "border-[#9E472A]"
                      : "border-transparent"
                  }`}
                >
                  <ImageFrame src={img.url} alt={img.alt} aspect="square" />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Details */}
        <Reveal className="md:col-span-6 md:pl-4">
          <div className="flex flex-wrap items-center gap-2">
            {category ? (
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6B2F]">
                {category.name.replace(/^\[Placeholder\]\s*/i, "")}
              </span>
            ) : null}
            {product.isPlaceholder ? (
              <Badge tone="neutral">Placeholder listing</Badge>
            ) : null}
          </div>

          <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#1E1714] sm:text-4xl">
            <AnimatedText as="span">{product.name}</AnimatedText>
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <PriceTag amountNgn={product.priceNgn} className="text-2xl" />
            {stockLevel === "out_of_stock" ? (
              <Badge tone="danger">Out of stock</Badge>
            ) : stockLevel === "low_stock" ? (
              <Badge tone="warning">Low stock ({product.stockQty} left)</Badge>
            ) : (
              <Badge tone="success">In stock ({product.stockQty} available)</Badge>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#3E342E]">
            {product.shortDescription}
          </p>

          <div className="mt-5 border-t border-[#E5DDD2] pt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4D46]">
              Details
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5A4D46]">
              {product.description}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex h-11 items-center self-start rounded-md border border-[#B9AC9C] bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={stockLevel === "out_of_stock" || quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-full w-11 items-center justify-center text-[#1E1714] hover:bg-[#F1EBE1] disabled:opacity-40 cursor-pointer"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="tabular-nums min-w-10 text-center text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                disabled={
                  stockLevel === "out_of_stock" || quantity >= product.stockQty
                }
                onClick={() =>
                  setQuantity((q) => Math.min(product.stockQty, q + 1))
                }
                className="inline-flex h-full w-11 items-center justify-center text-[#1E1714] hover:bg-[#F1EBE1] disabled:opacity-40 cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="flex-1"
              disabled={stockLevel === "out_of_stock"}
              onClick={handleAdd}
            >
              {stockLevel === "out_of_stock"
                ? "Currently out of stock"
                : "Add to bag"}
            </Button>
          </div>

          <div className="mt-6 rounded-lg border border-[#DDD3C6] bg-[#FAF7F2] p-4 text-xs text-[#5A4D46]">
            <p className="font-semibold text-[#1E1714]">How ordering works</p>
            <p className="mt-1 leading-relaxed">
              Add items to your bag and open WhatsApp from the bag page to
              confirm availability directly with {settings.storeName}. No online
              payment is collected on this site.
            </p>
            <a
              href={formatTelHref(settings.phone)}
              className="mt-2.5 inline-flex items-center gap-1.5 font-medium text-[#9E472A] hover:underline"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Or call {settings.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <LoadingState label="Loading product…" />
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}
