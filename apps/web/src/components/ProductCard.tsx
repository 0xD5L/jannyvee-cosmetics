"use client";

import Link from "next/link";
import { getStockLevel, type Product } from "@jannyvee/shared";
import { Badge, Button, ImageFrame, PriceTag } from "@jannyvee/ui";
import { useBagStore } from "@/store/bag-store";

export function ProductCard({
  product,
  categoryName,
}: {
  product: Product;
  categoryName?: string;
}) {
  const addItem = useBagStore((state) => state.addItem);
  const stockLevel = getStockLevel(product);
  const primaryImage = product.images[0];

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      priceNgn: product.priceNgn,
      imageUrl: primaryImage?.url,
      imageAlt: primaryImage?.alt ?? product.name,
      maxStock: product.stockQty,
      isPlaceholder: product.isPlaceholder,
    });
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#DDD3C6] bg-white transition-colors hover:border-[#B9AC9C]">
      <Link
        href={`/shop/product?slug=${encodeURIComponent(product.slug)}`}
        className="block p-3 pb-0"
      >
        <ImageFrame
          src={primaryImage?.url}
          alt={primaryImage?.alt ?? product.name}
          aspect="portrait"
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          {categoryName ? (
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#8C6B2F]">
              {categoryName.replace(/^\[Placeholder\]\s*/i, "")}
            </span>
          ) : null}
          {stockLevel === "out_of_stock" ? (
            <Badge tone="danger">Out of stock</Badge>
          ) : stockLevel === "low_stock" ? (
            <Badge tone="warning">Low stock</Badge>
          ) : null}
        </div>

        <Link
          href={`/shop/product?slug=${encodeURIComponent(product.slug)}`}
          className="mt-1.5 text-sm font-semibold leading-snug text-[#1E1714] hover:text-[#9E472A]"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs text-[#5A4D46]">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex flex-col gap-2.5 pt-4">
          <PriceTag amountNgn={product.priceNgn} className="text-base" />
          <Button
            variant={stockLevel === "out_of_stock" ? "outline" : "primary"}
            size="sm"
            fullWidth
            disabled={stockLevel === "out_of_stock"}
            onClick={handleAdd}
          >
            {stockLevel === "out_of_stock" ? "Unavailable" : "Add to bag"}
          </Button>
        </div>
      </div>
    </article>
  );
}
