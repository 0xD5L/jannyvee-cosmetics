"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface BagItem {
  productId: string;
  slug: string;
  name: string;
  priceNgn: number;
  imageUrl?: string;
  imageAlt: string;
  quantity: number;
  maxStock: number;
  isPlaceholder: boolean;
}

interface BagState {
  items: BagItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: Omit<BagItem, "quantity">, qty?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearBag: () => void;
}

export const useBagStore = create<BagState>()(
  persist(
    (set) => ({
      items: [],
      drawerOpen: false,
      setDrawerOpen: (open) => set({ drawerOpen: open }),
      addItem: (item, qty = 1) =>
        set((state) => {
          const safeQty = Math.max(1, Math.min(qty, item.maxStock || qty));
          const existing = state.items.find((i) => i.productId === item.productId);
          if (existing) {
            const nextQty = Math.min(
              existing.quantity + safeQty,
              item.maxStock > 0 ? item.maxStock : existing.quantity + safeQty
            );
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, ...item, quantity: nextQty }
                  : i
              ),
              drawerOpen: true,
            };
          }
          return {
            items: [...state.items, { ...item, quantity: safeQty }],
            drawerOpen: true,
          };
        }),
      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((i) => i.productId !== productId),
            };
          }
          return {
            items: state.items.map((i) =>
              i.productId === productId
                ? {
                    ...i,
                    quantity:
                      i.maxStock > 0 ? Math.min(quantity, i.maxStock) : quantity,
                  }
                : i
            ),
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),
      clearBag: () => set({ items: [] }),
    }),
    {
      name: "jannyvee:bag:v1",
      storage:
        typeof window !== "undefined"
          ? createJSONStorage(() => window.localStorage)
          : undefined,
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export function useBagHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated;
}

export function getBagCount(items: BagItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getBagSubtotal(items: BagItem[]): number {
  return items.reduce((sum, item) => sum + item.priceNgn * item.quantity, 0);
}
