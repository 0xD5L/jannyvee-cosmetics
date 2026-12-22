import type { Product } from "../types/product";

const BASE_TIME = "2026-01-01T09:00:00.000Z";

/**
 * Clearly labelled PLACEHOLDER products with sample NGN prices.
 * No real brand names, reviews, ratings, or verified stock are implied.
 * All image paths resolve to lightweight local SVGs under /placeholders/.
 */
export const SEED_PRODUCTS: Product[] = [
  {
    id: "prod_01",
    slug: "placeholder-gentle-facial-cleanser",
    name: "[Placeholder] Gentle Facial Cleanser",
    categoryId: "cat_skincare",
    priceNgn: 6500,
    stockQty: 14,
    lowStockThreshold: 5,
    status: "published",
    featured: true,
    shortDescription: "Sample placeholder item — replace with actual in-store cleanser listing.",
    description:
      "Placeholder product entry used to demonstrate the storefront layout, price formatting, and bag workflow. Replace the name, description, price, stock quantity, and photo with real store inventory.",
    images: [
      {
        id: "img_prod_01",
        url: "/placeholders/skincare-cleanser.svg",
        alt: "Placeholder illustration for Gentle Facial Cleanser",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-02T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_02",
    slug: "placeholder-hydrating-day-moisturiser",
    name: "[Placeholder] Hydrating Day Moisturiser",
    categoryId: "cat_skincare",
    priceNgn: 8500,
    stockQty: 4,
    lowStockThreshold: 5,
    status: "published",
    featured: true,
    shortDescription: "Sample placeholder item — demonstrates low-stock indicator.",
    description:
      "Placeholder product entry showcasing how low-stock items appear on both the customer product page and the admin overview dashboard. Replace with real stock details.",
    images: [
      {
        id: "img_prod_02",
        url: "/placeholders/skincare-cream.svg",
        alt: "Placeholder illustration for Hydrating Day Moisturiser",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-03T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_03",
    slug: "placeholder-everyday-lip-gloss",
    name: "[Placeholder] Everyday Lip Gloss",
    categoryId: "cat_makeup",
    priceNgn: 4200,
    stockQty: 22,
    lowStockThreshold: 6,
    status: "published",
    featured: true,
    shortDescription: "Sample placeholder item — replace with actual lip product.",
    description:
      "Placeholder makeup listing created for layout testing and catalogue filtering. Edit or archive this entry from the admin dashboard.",
    images: [
      {
        id: "img_prod_03",
        url: "/placeholders/makeup-lip.svg",
        alt: "Placeholder illustration for Everyday Lip Gloss",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-04T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_04",
    slug: "placeholder-matte-pressed-powder",
    name: "[Placeholder] Matte Pressed Powder",
    categoryId: "cat_makeup",
    priceNgn: 7800,
    stockQty: 0,
    lowStockThreshold: 4,
    status: "published",
    featured: false,
    shortDescription: "Sample placeholder item — demonstrates out-of-stock state.",
    description:
      "Placeholder product entry intentionally set to zero stock so the out-of-stock badge, disabled bag button, and admin restock alert can be verified.",
    images: [
      {
        id: "img_prod_04",
        url: "/placeholders/makeup-powder.svg",
        alt: "Placeholder illustration for Matte Pressed Powder",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-05T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_05",
    slug: "placeholder-nourishing-body-lotion",
    name: "[Placeholder] Nourishing Body Lotion",
    categoryId: "cat_bodycare",
    priceNgn: 7200,
    stockQty: 18,
    lowStockThreshold: 5,
    status: "published",
    featured: true,
    shortDescription: "Sample placeholder item — replace with actual body lotion.",
    description:
      "Placeholder body care listing for storefront browsing and WhatsApp checkout testing. Replace all fields with verified store inventory.",
    images: [
      {
        id: "img_prod_05",
        url: "/placeholders/body-lotion.svg",
        alt: "Placeholder illustration for Nourishing Body Lotion",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-06T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_06",
    slug: "placeholder-botanical-body-oil",
    name: "[Placeholder] Botanical Body Oil",
    categoryId: "cat_bodycare",
    priceNgn: 9500,
    stockQty: 3,
    lowStockThreshold: 5,
    status: "published",
    featured: false,
    shortDescription: "Sample placeholder item — low-stock preview.",
    description:
      "Placeholder product entry with sample NGN pricing. Actual stocked oils and sizes must be confirmed by the store before launch.",
    images: [
      {
        id: "img_prod_06",
        url: "/placeholders/body-oil.svg",
        alt: "Placeholder illustration for Botanical Body Oil",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-07T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_07",
    slug: "placeholder-moisturising-hair-cream",
    name: "[Placeholder] Moisturising Hair Cream",
    categoryId: "cat_haircare",
    priceNgn: 5800,
    stockQty: 11,
    lowStockThreshold: 4,
    status: "published",
    featured: true,
    shortDescription: "Sample placeholder item — replace with actual hair care listing.",
    description:
      "Placeholder hair care item for demonstrating category filters and search in the catalogue. Not a confirmed product in stock.",
    images: [
      {
        id: "img_prod_07",
        url: "/placeholders/hair-cream.svg",
        alt: "Placeholder illustration for Moisturising Hair Cream",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-08T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_08",
    slug: "placeholder-wide-tooth-comb-set",
    name: "[Placeholder] Styling Brush & Comb Set",
    categoryId: "cat_tools",
    priceNgn: 3500,
    stockQty: 16,
    lowStockThreshold: 5,
    status: "published",
    featured: false,
    shortDescription: "Sample placeholder item — tools & accessories preview.",
    description:
      "Placeholder beauty tool entry. Update with actual accessories carried at the Elelenwo Road store.",
    images: [
      {
        id: "img_prod_08",
        url: "/placeholders/tools-brush.svg",
        alt: "Placeholder illustration for Styling Brush and Comb Set",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-09T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_09",
    slug: "placeholder-daily-body-mist",
    name: "[Placeholder] Daily Body Mist",
    categoryId: "cat_fragrance",
    priceNgn: 8000,
    stockQty: 9,
    lowStockThreshold: 4,
    status: "published",
    featured: true,
    shortDescription: "Sample placeholder item — replace with actual fragrance item.",
    description:
      "Placeholder fragrance listing demonstrating featured product tiles on the home page. Replace before going live.",
    images: [
      {
        id: "img_prod_09",
        url: "/placeholders/fragrance-mist.svg",
        alt: "Placeholder illustration for Daily Body Mist",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-10T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_10",
    slug: "placeholder-blend-sponge-duo",
    name: "[Placeholder] Blending Sponge Duo",
    categoryId: "cat_tools",
    priceNgn: 2800,
    stockQty: 2,
    lowStockThreshold: 5,
    status: "published",
    featured: false,
    shortDescription: "Sample placeholder item — low-stock preview.",
    description:
      "Placeholder accessory listing to verify low-stock reporting and price sorting.",
    images: [
      {
        id: "img_prod_10",
        url: "/placeholders/tools-sponge.svg",
        alt: "Placeholder illustration for Blending Sponge Duo",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-11T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_11",
    slug: "placeholder-evening-eau-de-parfum",
    name: "[Placeholder] Evening Scent Draft",
    categoryId: "cat_fragrance",
    priceNgn: 18500,
    stockQty: 6,
    lowStockThreshold: 3,
    status: "draft",
    featured: false,
    shortDescription: "Draft placeholder — hidden from public storefront.",
    description:
      "Draft placeholder entry used to verify that unpublished items never appear on the customer website.",
    images: [
      {
        id: "img_prod_11",
        url: "/placeholders/fragrance-bottle.svg",
        alt: "Placeholder illustration for Evening Scent Draft",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-12T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
  {
    id: "prod_12",
    slug: "placeholder-archived-hair-oil",
    name: "[Placeholder] Seasonal Hair Oil (Archived)",
    categoryId: "cat_haircare",
    priceNgn: 6000,
    stockQty: 0,
    lowStockThreshold: 4,
    status: "archived",
    featured: false,
    shortDescription: "Archived placeholder — hidden from public storefront.",
    description:
      "Archived placeholder entry used to test archive/restore workflows in the admin dashboard.",
    images: [
      {
        id: "img_prod_12",
        url: "/placeholders/hair-oil.svg",
        alt: "Placeholder illustration for Archived Seasonal Hair Oil",
      },
    ],
    isPlaceholder: true,
    createdAt: "2026-01-13T10:00:00.000Z",
    updatedAt: BASE_TIME,
  },
];
