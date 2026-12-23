"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { motionDurations, motionEasings, revealVariants, staggerVariants } from "@/lib/motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import {
  Button,
  buttonClasses,
  ImageFrame,
  PriceTag,
} from "@jannyvee/ui";
import {
  getBagSubtotal,
  useBagHydrated,
  useBagStore,
} from "@/store/bag-store";

export function BagDrawer() {
  const drawerOpen = useBagStore((state) => state.drawerOpen);
  const setDrawerOpen = useBagStore((state) => state.setDrawerOpen);
  const items = useBagStore((state) => state.items);
  const updateQuantity = useBagStore((state) => state.updateQuantity);
  const removeItem = useBagStore((state) => state.removeItem);
  const hydrated = useBagHydrated();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, setDrawerOpen]);

  const subtotal = hydrated ? getBagSubtotal(items) : 0;

  return (
    <AnimatePresence>
      {drawerOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.button
            type="button"
            aria-label="Close bag overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionDurations.fast }}
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 bg-[#1E1714]/50 cursor-pointer"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: motionDurations.normal, ease: motionEasings.standard }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF7F2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DDD3C6] px-5 py-4">
              <h2 className="font-display text-2xl font-semibold text-[#1E1714]">
                Your Bag
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DDD3C6] bg-white text-[#1E1714] hover:border-[#9E472A] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {!hydrated || items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="text-base font-medium text-[#1E1714]">
                    Your bag is empty
                  </p>
                  <p className="mt-1.5 text-sm text-[#5A4D46]">
                    Browse the catalogue and add items to prepare a WhatsApp inquiry.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setDrawerOpen(false)}
                    className={buttonClasses({
                      variant: "primary",
                      size: "sm",
                      className: "mt-5",
                    })}
                  >
                    Browse Shop
                  </Link>
                </div>
              ) : (
                <motion.ul variants={staggerVariants} initial="hidden" animate="visible" className="divide-y divide-[#E5DDD2]">
                  {items.map((item) => (
                    <motion.li key={item.productId} variants={revealVariants} className="flex gap-3 py-4">
                      <div className="w-18 shrink-0">
                        <ImageFrame
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          aspect="portrait"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <Link
                          href={`/shop/product?slug=${encodeURIComponent(item.slug)}`}
                          onClick={() => setDrawerOpen(false)}
                          className="truncate text-sm font-semibold text-[#1E1714] hover:text-[#9E472A]"
                        >
                          {item.name}
                        </Link>
                        <PriceTag
                          amountNgn={item.priceNgn}
                          className="mt-0.5 text-sm text-[#5A4D46]"
                        />
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex items-center rounded-md border border-[#DDD3C6] bg-white">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity - 1)
                              }
                              className="inline-flex h-8 w-8 items-center justify-center text-[#1E1714] hover:bg-[#F1EBE1] cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="tabular-nums min-w-7 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() =>
                                updateQuantity(item.productId, item.quantity + 1)
                              }
                              className="inline-flex h-8 w-8 items-center justify-center text-[#1E1714] hover:bg-[#F1EBE1] cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeItem(item.productId)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5A4D46] hover:bg-[#FBEAEA] hover:text-[#9B2C2C] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </div>

            {hydrated && items.length > 0 ? (
              <div className="border-t border-[#DDD3C6] bg-white px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5A4D46]">Estimated subtotal</span>
                  <PriceTag amountNgn={subtotal} className="text-base" />
                </div>
                <p className="mt-1 text-xs text-[#5A4D46]">
                  Checkout prepares a WhatsApp message. No online payment here.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/bag"
                    onClick={() => setDrawerOpen(false)}
                    className={buttonClasses({ variant: "primary", className: "w-full" })}
                  >
                    Review Bag &amp; Order via WhatsApp
                  </Link>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => setDrawerOpen(false)}
                  >
                    Continue Shopping
                  </Button>
                </div>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
