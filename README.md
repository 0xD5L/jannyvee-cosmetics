# Jannyvee Cosmetics Store

Monorepo containing a customer-facing storefront (`apps/web`) and a separate admin dashboard (`apps/admin`), built as independent Next.js (App Router) static exports sharing types, repository interfaces, seed data, and minimal UI primitives.

> **Important (Phase 1 — Mock Data Mode):**
> This build uses a browser `localStorage` mock adapter. **Separate deployments do not share `localStorage`, so changes made in the admin dashboard will NOT appear on the live customer website.** The admin login screen in mock mode is a **demo screen only — NOT real authentication or security**.

---

## Verified Business Facts (from Google Maps)

| Field | Value | Status |
|---|---|---|
| Name | Jannyvee Cosmetics Store | Verified |
| Address | Elelenwo Road by Mosque, beside Police Station, Rumukrushi, Port Harcourt 500102, Rivers, Nigeria | Verified |
| Phone | `+234 816 278 6216` | Verified |
| Coordinates | `4.8515074, 7.0606188` | Verified |
| Category | cosmetics store | Verified |
| Listed hours | `24 hours, daily` | **UNCONFIRMED** (editable in Admin Settings; not headlined or included in JSON-LD) |
| WhatsApp number | Defaults to `+234 816 278 6216` | **UNCONFIRMED** (editable in Admin Settings with confirmation toggle) |

No reviews, ratings, awards, founding year, owner story, brands stocked, or delivery terms have been invented.

---

## Complete List of Placeholders

Every placeholder below is synthetic and must be replaced with real store information before going live:

### Categories (`packages/shared/src/seed/categories.ts`)
1. `cat_skincare` — `[Placeholder] Skincare`
2. `cat_makeup` — `[Placeholder] Makeup`
3. `cat_haircare` — `[Placeholder] Hair Care`
4. `cat_bodycare` — `[Placeholder] Body Care`
5. `cat_fragrance` — `[Placeholder] Fragrance`
6. `cat_tools` — `[Placeholder] Tools & Accessories`

### Products (`packages/shared/src/seed/products.ts`)
1. `prod_01` — `[Placeholder] Gentle Facial Cleanser` (₦6,500, stock: 14, published, featured)
2. `prod_02` — `[Placeholder] Hydrating Day Moisturiser` (₦8,500, stock: 4, low stock, published, featured)
3. `prod_03` — `[Placeholder] Everyday Lip Gloss` (₦4,200, stock: 22, published, featured)
4. `prod_04` — `[Placeholder] Matte Pressed Powder` (₦7,800, stock: 0, out of stock, published)
5. `prod_05` — `[Placeholder] Nourishing Body Lotion` (₦7,200, stock: 18, published, featured)
6. `prod_06` — `[Placeholder] Botanical Body Oil` (₦9,500, stock: 3, low stock, published)
7. `prod_07` — `[Placeholder] Moisturising Hair Cream` (₦5,800, stock: 11, published, featured)
8. `prod_08` — `[Placeholder] Styling Brush & Comb Set` (₦3,500, stock: 16, published)
9. `prod_09` — `[Placeholder] Daily Body Mist` (₦8,000, stock: 9, published, featured)
10. `prod_10` — `[Placeholder] Blending Sponge Duo` (₦2,800, stock: 2, low stock, published)
11. `prod_11` — `[Placeholder] Evening Scent Draft` (₦18,500, stock: 6, draft — hidden from public storefront)
12. `prod_12` — `[Placeholder] Seasonal Hair Oil (Archived)` (₦6,000, stock: 0, archived — hidden from public storefront)

### Placeholder Images (`apps/web/public/placeholders/*.svg`)
Lightweight local SVG illustrations labelled `PLACEHOLDER IMAGE`:
- `skincare-cleanser.svg`
- `skincare-cream.svg`
- `makeup-lip.svg`
- `makeup-powder.svg`
- `body-lotion.svg`
- `body-oil.svg`
- `hair-cream.svg`
- `tools-brush.svg`
- `fragrance-mist.svg`
- `tools-sponge.svg`
- `fragrance-bottle.svg`
- `hair-oil.svg`

### Sample Admin Orders (`packages/shared/src/seed/orders.ts`)
1. `JV-DEMO-1001` — `[Placeholder] Customer A` (WhatsApp, pending, ₦14,900)
2. `JV-DEMO-1002` — `[Placeholder] Walk-in Customer B` (walk-in, completed, ₦7,200)
3. `JV-DEMO-1003` — `[Placeholder] Customer C` (WhatsApp, confirmed, ₦16,500)
4. `JV-DEMO-1004` — `[Placeholder] Customer D` (walk-in, ready, ₦11,600)

### Copy & Configuration Placeholders
- `/about` page contains a dashed placeholder box noting owner story, founding year, brands stocked, awards, reviews, and delivery terms are intentionally omitted until verified.
- `.env.example` uses `NEXT_PUBLIC_SITE_URL=https://jannyvee-cosmetics.example.com` as a placeholder domain for Open Graph, canonical URLs, `robots.txt`, and `sitemap.xml`.
- Admin login default display email: `demo@jannyvee.local` (mock mode only).
- `whatsappNumber` defaults to `+234 816 278 6216` with `whatsappConfirmed: false` until the owner confirms it is registered on WhatsApp.

---

## Workspace Structure

```text
jannyvee-cosmetics/
├── apps/
│   ├── web/        # Customer storefront (static Next.js export -> apps/web/out)
│   └── admin/      # Admin dashboard (static Next.js export -> apps/admin/out)
└── packages/
    ├── shared/     # Types, repository interfaces, mock adapter, seed data, formatters, validation
    └── ui/         # Components shared by BOTH apps only
```

Neither `apps/web` nor `apps/admin` imports from the other. Both consume repository interfaces from `@jannyvee/shared` only.

### Why `/shop/product?slug=...`?
Both apps use `output: "export"` so there is no server or API layer. A query-parameter product detail route allows a single exported shell page to resolve **any** product added later via Admin + Firestore (Phase 2) without requiring a rebuild or redeploy.

---

## Setup & Commands

Requirements: Node.js 20+ and `pnpm` 10+.

```bash
pnpm install

# Development servers
pnpm dev:web      # http://localhost:3000
pnpm dev:admin    # http://localhost:3001

# Verification
pnpm typecheck
pnpm lint
pnpm build
```

Copy `.env.example` to `.env.local` inside `apps/web` and/or `apps/admin` as needed:

```env
NEXT_PUBLIC_DATA_ADAPTER=mock
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
```

---

## Independent Deployment

Deploy `apps/web` and `apps/admin` as two separate static sites (e.g. Cloudflare Pages, Netlify, or Vercel):

| App | Build Command (from repo root) | Output Directory |
|---|---|---|
| Storefront | `pnpm --filter @jannyvee/web build` | `apps/web/out` |
| Admin Dashboard | `pnpm --filter @jannyvee/admin build` | `apps/admin/out` |

Remember: in `mock` mode, each site's `localStorage` is isolated per browser and per origin. Do not expect admin edits to appear on the storefront until the Phase 2 Firebase adapter is approved and configured.

---

## Phase 2 Roadmap (Firebase)

After auditing the repository interfaces and mock adapter and receiving approval, a modular Firebase Web SDK adapter will be added behind the exact same `@jannyvee/shared` interfaces:
- Cloud Firestore (`products`, `categories`, `orders`, `settings`, `admins`)
- Firebase Auth replacing the demo login screen
- Cloud Storage for product images (public read, admin write, MIME/size limits)
- Security rules, composite indexes, and local emulator rule tests
