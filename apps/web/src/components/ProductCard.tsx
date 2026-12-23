"use client";

import Link from "next/link";
import { getStockLevel, type Product } from "@jannyvee/shared";
import { Badge, Button, Card, CardContent, ImageFrame, PriceTag } from "@jannyvee/ui";
import { useBagStore } from "@/store/bag-store";
import { motion } from "motion/react";
import { interactionTransition, revealVariants } from "@/lib/motion";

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
    <motion.div variants={revealVariants} whileHover={{ y: -3 }} whileTap={{ scale: 0.99 }} transition={interactionTransition} className="h-full">
    <Card className="group h-full overflow-hidden py-0 transition-shadow hover:shadow-md">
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

      <CardContent className="flex flex-1 flex-col gap-0 px-4 pb-4 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          {categoryName ? (
            <span className="text-[11px] font-medium uppercase tracking-wider text-brass">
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
          className="mt-1.5 text-sm font-semibold leading-snug text-card-foreground hover:text-primary"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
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
      </CardContent>
    </Card>
    </motion.div>
  );
}
