"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Minus, Phone, Plus, Trash2 } from "lucide-react";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatTelHref,
} from "@jannyvee/shared";
import {
  Button,
  buttonClasses,
  EmptyState,
  ImageFrame,
  Input,
  Label,
  PriceTag,
  Textarea,
} from "@jannyvee/ui";
import { usePublicSettings } from "@/hooks/usePublicCatalog";
import {
  getBagSubtotal,
  useBagHydrated,
  useBagStore,
} from "@/store/bag-store";
import { AnimatedText, Reveal } from "@/components/MotionPrimitives";
import { motion } from "motion/react";
import { revealVariants, staggerVariants } from "@/lib/motion";

export default function BagPage() {
  const { settings } = usePublicSettings();
  const hydrated = useBagHydrated();
  const items = useBagStore((state) => state.items);
  const updateQuantity = useBagStore((state) => state.updateQuantity);
  const removeItem = useBagStore((state) => state.removeItem);
  const clearBag = useBagStore((state) => state.clearBag);

  const [customerName, setCustomerName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const subtotal = hydrated ? getBagSubtotal(items) : 0;

  const checkoutParams = {
    storeName: settings.storeName,
    whatsappNumber: settings.whatsappNumber,
    items: items.map((i) => ({
      name: i.name,
      quantity: i.quantity,
      unitPriceNgn: i.priceNgn,
      isPlaceholder: i.isPlaceholder,
    })),
    customerName,
    note,
  };

  const whatsappUrl = buildWhatsAppOrderUrl(checkoutParams);
  const messagePreview = buildWhatsAppOrderMessage(checkoutParams);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(messagePreview);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="border-b border-[#DDD3C6] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6B2F]">
          WhatsApp Checkout
        </p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-[#1E1714] sm:text-5xl">
          <AnimatedText as="span">Your Bag</AnimatedText>
        </h1>
        <p className="mt-2 text-sm text-[#5A4D46]">
          Saved locally on this device. No online payment is taken — sending your
          bag opens WhatsApp with a prefilled inquiry.
        </p>
      </div>

      {!hydrated || items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Your bag is currently empty"
            description="Add items from the shop catalogue to build your order inquiry."
            action={
              <Link
                href="/shop"
                className={buttonClasses({ variant: "primary" })}
              >
                Browse Shop
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Bag items */}
          <div className="lg:col-span-7">
            <motion.ul variants={staggerVariants} initial="hidden" animate="visible" className="divide-y divide-[#DDD3C6] rounded-lg border border-[#DDD3C6] bg-white">
              {items.map((item) => (
                <motion.li key={item.productId} variants={revealVariants} className="flex gap-4 p-4">
                  <Link
                    href={`/shop/product?slug=${encodeURIComponent(item.slug)}`}
                    className="w-20 shrink-0"
                  >
                    <ImageFrame
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      aspect="portrait"
                    />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/product?slug=${encodeURIComponent(item.slug)}`}
                        className="text-sm font-semibold text-[#1E1714] hover:text-[#9E472A]"
                      >
                        {item.name}
                      </Link>
                      <PriceTag
                        amountNgn={item.priceNgn * item.quantity}
                        className="shrink-0 text-sm"
                      />
                    </div>
                    <p className="mt-0.5 text-xs text-[#5A4D46]">
                      <PriceTag
                        amountNgn={item.priceNgn}
                        className="text-xs font-normal text-[#5A4D46]"
                      />{" "}
                      each
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-md border border-[#DDD3C6] bg-[#FAF7F2]">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                          }
                          className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#F1EBE1] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums min-w-8 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                          }
                          className="inline-flex h-9 w-9 items-center justify-center hover:bg-[#F1EBE1] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium text-[#5A4D46] hover:bg-[#FBEAEA] hover:text-[#9B2C2C] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </motion.ul>

            <div className="mt-3 flex justify-end">
              <Button variant="ghost" size="sm" onClick={clearBag}>
                Clear bag
              </Button>
            </div>
          </div>

          {/* Checkout panel */}
          <Reveal className="lg:col-span-5">
            <div className="rounded-lg border border-[#DDD3C6] bg-white p-5">
              <h2 className="font-display text-2xl font-semibold text-[#1E1714]">
                Order Inquiry Summary
              </h2>

              <div className="mt-4 flex items-center justify-between border-b border-[#E5DDD2] pb-3 text-sm">
                <span className="text-[#5A4D46]">Estimated subtotal</span>
                <PriceTag amountNgn={subtotal} className="text-lg" />
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <Label htmlFor="bag-customer-name">Your name (optional)</Label>
                  <Input
                    id="bag-customer-name"
                    placeholder="e.g. Chidinma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="bag-note">Note for the store (optional)</Label>
                  <Textarea
                    id="bag-note"
                    placeholder="Questions about pickup time or product availability…"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>

              {!settings.whatsappConfirmed ? (
                <p className="mt-4 rounded-md border border-[#EDD5A6] bg-[#FDF3E1] px-3 py-2.5 text-xs text-[#7A4900]">
                  <strong>Please note:</strong> WhatsApp registration for{" "}
                  <span className="font-mono">{settings.whatsappNumber}</span> has
                  not yet been confirmed by the store owner. You can update it in
                  Admin Settings, or call the store directly if WhatsApp is
                  unavailable.
                </p>
              ) : null}

              <div className="mt-5 flex flex-col gap-2.5">
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses({
                      variant: "primary",
                      size: "lg",
                      className: "w-full",
                    })}
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Send Order via WhatsApp
                  </a>
                ) : (
                  <p className="text-xs text-[#9B2C2C]">
                    No WhatsApp number configured yet. Please call the store.
                  </p>
                )}

                <Button variant="outline" fullWidth onClick={handleCopyMessage}>
                  {copied ? "Message copied" : "Copy order message"}
                </Button>

                <a
                  href={formatTelHref(settings.phone)}
                  className={buttonClasses({
                    variant: "ghost",
                    size: "sm",
                    className: "w-full",
                  })}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {settings.phone}
                </a>
              </div>

              <details className="mt-4 text-xs text-[#5A4D46]">
                <summary className="cursor-pointer font-medium text-[#1E1714]">
                  Preview WhatsApp message
                </summary>
                <pre className="mt-2 whitespace-pre-wrap rounded-md border border-[#E5DDD2] bg-[#FAF7F2] p-3 font-sans text-xs leading-relaxed text-[#3E342E]">
                  {messagePreview}
                </pre>
              </details>
            </div>
          </Reveal>
        </div>
      )}
    </div>
  );
}
