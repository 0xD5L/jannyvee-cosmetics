import type { Category } from "../types/category";

const BASE_TIME = "2026-01-01T09:00:00.000Z";

/**
 * Clearly labelled PLACEHOLDER categories for initial storefront & dashboard layout.
 * Replace with real inventory categories in the admin dashboard.
 */
export const SEED_CATEGORIES: Category[] = [
  {
    id: "cat_skincare",
    name: "[Placeholder] Skincare",
    slug: "skincare",
    sortOrder: 0,
    isVisible: true,
    description: "Placeholder category for cleansers, moisturisers, and daily skin essentials.",
    isPlaceholder: true,
    createdAt: BASE_TIME,
    updatedAt: BASE_TIME,
  },
  {
    id: "cat_makeup",
    name: "[Placeholder] Makeup",
    slug: "makeup",
    sortOrder: 1,
    isVisible: true,
    description: "Placeholder category for complexion, lip, and eye colour items.",
    isPlaceholder: true,
    createdAt: BASE_TIME,
    updatedAt: BASE_TIME,
  },
  {
    id: "cat_haircare",
    name: "[Placeholder] Hair Care",
    slug: "hair-care",
    sortOrder: 2,
    isVisible: true,
    description: "Placeholder category for shampoos, conditioners, and styling items.",
    isPlaceholder: true,
    createdAt: BASE_TIME,
    updatedAt: BASE_TIME,
  },
  {
    id: "cat_bodycare",
    name: "[Placeholder] Body Care",
    slug: "body-care",
    sortOrder: 3,
    isVisible: true,
    description: "Placeholder category for washes, lotions, and body oils.",
    isPlaceholder: true,
    createdAt: BASE_TIME,
    updatedAt: BASE_TIME,
  },
  {
    id: "cat_fragrance",
    name: "[Placeholder] Fragrance",
    slug: "fragrance",
    sortOrder: 4,
    isVisible: true,
    description: "Placeholder category for body mists and personal scents.",
    isPlaceholder: true,
    createdAt: BASE_TIME,
    updatedAt: BASE_TIME,
  },
  {
    id: "cat_tools",
    name: "[Placeholder] Tools & Accessories",
    slug: "tools-accessories",
    sortOrder: 5,
    isVisible: true,
    description: "Placeholder category for brushes, sponges, and everyday beauty tools.",
    isPlaceholder: true,
    createdAt: BASE_TIME,
    updatedAt: BASE_TIME,
  },
];
