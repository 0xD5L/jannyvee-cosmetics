"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import type { ProductSortOption } from "@jannyvee/shared";
import {
  Button,
  EmptyState,
  ErrorState,
  Input,
  LoadingState,
  Select,
} from "@jannyvee/ui";
import { ProductCard } from "@/components/ProductCard";
import {
  usePublicCategories,
  usePublicProducts,
} from "@/hooks/usePublicCatalog";

function ShopCatalog() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "";
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState(initialCategory);
  const [sort, setSort] = useState<ProductSortOption>("featured");

  useEffect(() => {
    const paramCat = searchParams.get("category") ?? "";
    setCategoryId(paramCat);
  }, [searchParams]);

  const {
    categories,
    loading: catLoading,
    error: catError,
    retry: retryCats,
  } = usePublicCategories();
  const {
    products,
    loading: prodLoading,
    error: prodError,
    retry: retryProds,
  } = usePublicProducts({
    search,
    categoryId: categoryId || undefined,
    sort,
  });

  const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));
  const hasFilters = Boolean(search.trim() || categoryId);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#DDD3C6] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
          Catalogue
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-[#1E1714] sm:text-5xl">
          Shop
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#5A4D46]">
          Prices are shown in Nigerian Naira (NGN). Current listings are labelled
          placeholder items demonstrating search, filtering, and WhatsApp order
          preparation.
        </p>
      </div>

      {/* Controls */}
      <div className="mt-6 grid gap-3 sm:grid-cols-12">
        <div className="relative sm:col-span-5">
          <label htmlFor="shop-search" className="sr-only">
            Search products
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A4D46]"
            aria-hidden="true"
          />
          <Input
            id="shop-search"
            type="search"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 pr-9"
          />
          {search ? (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#5A4D46] hover:text-[#1E1714] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="sm:col-span-4">
          <label htmlFor="shop-category" className="sr-only">
            Filter by category
          </label>
          <Select
            id="shop-category"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            disabled={catLoading}
          >
            <option value="">All categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </Select>
        </div>

        <div className="sm:col-span-3">
          <label htmlFor="shop-sort" className="sr-only">
            Sort products
          </label>
          <Select
            id="shop-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as ProductSortOption)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price_asc">Price: Low to high</option>
            <option value="price_desc">Price: High to low</option>
            <option value="newest">Newest first</option>
          </Select>
        </div>
      </div>

      {catError ? (
        <div className="mt-4">
          <ErrorState
            title="Could not load categories"
            message={catError}
            onRetry={retryCats}
          />
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5A4D46]">
        <p aria-live="polite">
          {prodLoading
            ? "Updating results…"
            : `${products.length} item${products.length === 1 ? "" : "s"} found`}
        </p>
        {hasFilters ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearch("");
              setCategoryId("");
            }}
          >
            Reset filters
          </Button>
        ) : null}
      </div>

      <div className="mt-5">
        {prodLoading ? (
          <LoadingState label="Loading catalogue…" />
        ) : prodError ? (
          <ErrorState message={prodError} onRetry={retryProds} />
        ) : products.length === 0 ? (
          <EmptyState
            title="No matching items"
            description="Try a different search term or reset the category filter."
            action={
              hasFilters ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setCategoryId("");
                  }}
                >
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryName={categoryNameById.get(product.categoryId)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <LoadingState label="Loading shop…" />
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
