import type { Order } from "../types/order";

/**
 * Sample PLACEHOLDER orders for the admin dashboard.
 * These are synthetic entries only, not real customer records.
 */
export const SEED_ORDERS: Order[] = [
  {
    id: "ord_seed_01",
    orderNumber: "JV-DEMO-1001",
    channel: "whatsapp",
    status: "pending",
    customerName: "[Placeholder] Customer A",
    customerPhone: "0800 000 0001",
    items: [
      {
        productId: "prod_01",
        name: "[Placeholder] Gentle Facial Cleanser",
        unitPriceNgn: 6500,
        quantity: 1,
        lineTotalNgn: 6500,
      },
      {
        productId: "prod_03",
        name: "[Placeholder] Everyday Lip Gloss",
        unitPriceNgn: 4200,
        quantity: 2,
        lineTotalNgn: 8400,
      },
    ],
    totalNgn: 14900,
    notes: "Sample placeholder WhatsApp inquiry.",
    isPlaceholder: true,
    createdAt: "2026-02-10T11:20:00.000Z",
    updatedAt: "2026-02-10T11:20:00.000Z",
  },
  {
    id: "ord_seed_02",
    orderNumber: "JV-DEMO-1002",
    channel: "walk_in",
    status: "completed",
    customerName: "[Placeholder] Walk-in Customer B",
    items: [
      {
        productId: "prod_05",
        name: "[Placeholder] Nourishing Body Lotion",
        unitPriceNgn: 7200,
        quantity: 1,
        lineTotalNgn: 7200,
      },
    ],
    totalNgn: 7200,
    notes: "Sample placeholder walk-in sale.",
    isPlaceholder: true,
    createdAt: "2026-02-09T15:05:00.000Z",
    updatedAt: "2026-02-09T15:15:00.000Z",
  },
  {
    id: "ord_seed_03",
    orderNumber: "JV-DEMO-1003",
    channel: "whatsapp",
    status: "confirmed",
    customerName: "[Placeholder] Customer C",
    customerPhone: "0800 000 0003",
    items: [
      {
        productId: "prod_09",
        name: "[Placeholder] Daily Body Mist",
        unitPriceNgn: 8000,
        quantity: 1,
        lineTotalNgn: 8000,
      },
      {
        productId: "prod_02",
        name: "[Placeholder] Hydrating Day Moisturiser",
        unitPriceNgn: 8500,
        quantity: 1,
        lineTotalNgn: 8500,
      },
    ],
    totalNgn: 16500,
    notes: "Sample placeholder order awaiting pickup.",
    isPlaceholder: true,
    createdAt: "2026-02-08T09:40:00.000Z",
    updatedAt: "2026-02-08T10:15:00.000Z",
  },
  {
    id: "ord_seed_04",
    orderNumber: "JV-DEMO-1004",
    channel: "walk_in",
    status: "ready",
    customerName: "[Placeholder] Customer D",
    items: [
      {
        productId: "prod_07",
        name: "[Placeholder] Moisturising Hair Cream",
        unitPriceNgn: 5800,
        quantity: 2,
        lineTotalNgn: 11600,
      },
    ],
    totalNgn: 11600,
    notes: "Sample placeholder reserved pickup.",
    isPlaceholder: true,
    createdAt: "2026-02-07T13:10:00.000Z",
    updatedAt: "2026-02-07T13:30:00.000Z",
  },
];
