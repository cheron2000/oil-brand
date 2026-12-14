# Codebase Context — `oil-brand` (**Originals**)

> **Repository:** [oil-brand](file:///c:/Users/sarth/Desktop/Workspace/oil-brand)
> **Brand:** Originals (Edible oils showcase & direct-contact site — Pune, Maharashtra, India)
> **Stack:** Next.js `16.5.1` (App Router) · React `19.3.1` · TypeScript `5.9.3` · Tailwind CSS `4.3.5` (custom editorial CSS) · Supabase (`@supabase/ssr`, `@supabase/supabase-js`) · Vercel + GitHub Actions CI

---

## 1. High-Level Purpose & Business Model

**Originals** is a product showcase and direct-enquiry website for an edible oil business in Pune, Maharashtra, India.
- **No e-commerce cart/checkout:** Visitors browse published oils (`Almond`, `Safflower`, `Sunflower`, `Soybean` by default) and enquire directly via **Phone (`tel:`)** or **WhatsApp (`https://wa.me/`)** with pre-filled messages.
- **Conservative compliance posture:** Deliberately avoids unverified claims (`cold-pressed`, `wood-pressed`, `organic`, `chemical-free`, FSSAI registration numbers, or invented prices) until verified.
- **Dual-mode data source:** Reads live data from Supabase PostgreSQL when `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set, and gracefully falls back to 4 hardcoded `fallbackProducts` in [products.ts](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/lib/products.ts) if unconfigured or on fetch failure.

---

## 2. Directory & File Architecture

```text
oil-brand/
├── .github/workflows/ci.yml              # CI: lint, typecheck, build on push/PR to main
├── supabase/migrations/
│   └── 0001_admin_catalogue.sql          # Tables, triggers, RLS, seed data, Storage bucket
├── originals-symbol.svg                  # Official "Originals" vector symbol (not yet wired into app)
├── next.config.ts                        # poweredByHeader: false, reactStrictMode: true
├── tsconfig.json                         # strict: true, path alias @/* -> ./src/*
├── eslint.config.mjs                     # eslint-config-next/core-web-vitals + typescript
├── postcss.config.mjs                    # @tailwindcss/postcss
└── src/
    ├── proxy.ts                          # Next.js 16 request proxy refreshing Supabase auth cookies
    ├── lib/
    │   ├── site.ts                       # Central brand config, phone/WhatsApp link builders
    │   ├── products.ts                   # Product types, fallback data, Supabase queries, INR formatter
    │   └── supabase/
    │       ├── config.ts                 # isSupabaseConfigured() env check
    │       ├── client.ts                 # Browser Supabase client (used for direct image upload)
    │       └── server.ts                 # Cookie-aware SSR Supabase client
    ├── components/
    │   ├── brand-mark.tsx                # Inline SVG mark (still using legacy teardrop icon)
    │   ├── site-header.tsx               # Sticky-style header, desktop + mobile nav, WhatsApp CTA
    │   ├── site-footer.tsx               # 3-column footer + copyright + privacy link
    │   ├── contact-actions.tsx           # Reusable Call + WhatsApp button pair
    │   ├── product-card.tsx              # Grid card linking to /products/[slug]
    │   └── product-art.tsx               # Renders uploaded cover photo OR CSS bottle illustration
    └── app/
        ├── globals.css                   # Public site design system (editorial serif/sans + responsive)
        ├── layout.tsx                    # Root metadata, Viewport, SiteHeader + main + SiteFooter
        ├── icon.svg                      # Favicon (still using legacy teardrop icon)
        ├── not-found.tsx                 # 404 page
        ├── robots.ts                     # Allows /, disallows /api/ and /admin/
        ├── sitemap.ts                    # Dynamic sitemap combining static routes + published products
        ├── page.tsx                      # Home page (hero, strip, 4-product grid, process, values, contact)
        ├── products/page.tsx             # Full published catalogue (/products)
        ├── products/[slug]/page.tsx      # Dynamic product detail + pre-filled WhatsApp enquiry
        ├── about/page.tsx                # Business overview
        ├── our-process/page.tsx          # Extraction & processing transparency notice
        ├── quality/page.tsx              # Quality & FSSAI status notice
        ├── contact/page.tsx              # Direct contact panel + maps link
        ├── privacy-policy/page.tsx       # Direct-contact privacy policy
        └── admin/
            ├── admin.css                 # Standalone admin studio stylesheet
            ├── layout.tsx                # Sidebar shell (skipped if Supabase unconfigured)
            ├── actions.ts                # Server Actions: saveProduct, deleteProduct, saveCategory, signIn, signOut
            ├── page.tsx                  # Dashboard stats (total/published/drafts) + recent table
            ├── login/page.tsx            # Email/password login form
            ├── setup/page.tsx            # Guided instructions when Supabase isn't configured
            ├── products/page.tsx         # All products table (drafts + published)
            ├── products/new/page.tsx     # New product page
            ├── products/[id]/page.tsx    # Edit product page
            ├── products/editor.tsx       # Client form + multi-image uploader to Supabase Storage
            ├── categories/page.tsx       # Categories listing page
            └── categories/manager.tsx    # Client form to add/upsert categories
```

---

## 3. Database & Storage Schema ([0001_admin_catalogue.sql](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/supabase/migrations/0001_admin_catalogue.sql))

### Tables
1. **`public.categories`**
   - `id uuid primary key default gen_random_uuid()`
   - `name text not null`, `slug text not null unique`, `created_at timestamptz not null default now()`
   - **Seeded:** `'Nut oil'`, `'Seed oil'`, `'Cooking oil'`
2. **`public.products`**
   - `id uuid primary key default gen_random_uuid()`
   - `slug text not null unique`
   - `name text not null`
   - `category text not null` *(plain text storing category name — no foreign key to `categories`)*
   - `summary text`, `description text`, `extraction_note text`
   - `colour text not null default 'gold' check(colour in ('gold','green','rose','amber'))`
   - `pack_sizes text[] not null default '{}'`
   - `price numeric(12,2)` *(nullable; `null` renders as `"Price to be added"`)*
   - `price_unit text not null default 'litre'`
   - `status text not null default 'draft' check(status in ('draft','published'))`
   - `images jsonb not null default '[]'::jsonb` *(array of `{ url, path, alt }`)*
   - `created_at`, `updated_at` *(auto-updated via `products_set_updated_at` trigger)*
   - **Index:** `products_status_updated_idx (status, updated_at desc)`
   - **Seeded:** `almond-oil`, `safflower-oil`, `sunflower-oil`, `soybean-oil` (`status='published'`, `price=null`, `pack_sizes=['Custom pack sizes']`)

### Storage Bucket & Policies
- Bucket: `product-images` (`public: true`, `file_size_limit: 5242880` [5 MB], MIME types: `image/jpeg`, `image/png`, `image/webp`, `image/avif`).
- Upload path convention enforced by RLS & [editor.tsx](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/admin/products/editor.tsx): `${user.id}/${crypto.randomUUID()}-${sanitizedFileName}`.

### Row-Level Security (RLS) Model
- **Public (`anon`):** Can `SELECT` all `categories`, `SELECT` `products` where `status = 'published'`, and `SELECT` objects in `product-images`.
- **Admins (`authenticated`):** Any authenticated user has full `ALL` privileges on `categories` and `products` (`using(true) with check(true)`).
  > [!IMPORTANT]
  > Security depends entirely on keeping **public sign-ups disabled** in Supabase Auth (`README.md` step 6) because any `authenticated` user is treated as an admin.

---

## 4. Data Flow & Auth Architecture

1. **Request Session Refresh ([proxy.ts](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/proxy.ts)):**
   - Next.js 16 `proxy()` runs on all non-static routes and calls `supabase.auth.getUser()` to refresh auth cookies.
   - Note: `proxy.ts` does **not** enforce redirects; route guards live inside each `/admin/*` Server Component.
2. **Public Pages (`/`, `/products`, `/products/[slug]`):**
   - Marked `export const dynamic = "force-dynamic"` so edits made in `/admin` reflect immediately without rebuilding.
   - `getProducts()` queries `products` where `status = 'published'`, ordered by `updated_at desc`.
3. **Admin Mutations ([actions.ts](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/admin/actions.ts)):**
   - Every mutation runs `requireAdmin()` (`supabase.auth.getUser()`, redirects to `/admin/login` if missing).
   - **Image Lifecycle:** [editor.tsx](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/admin/products/editor.tsx) uploads image files directly from the browser via `@supabase/ssr` browser client (`client.ts`). When saving an edited product, `saveProduct()` diffs the previous `images` array against retained paths and deletes removed files from Storage; `deleteProduct()` removes all associated images from Storage.
   - Revalidates `/`, `/products`, `/products/[slug]`, and `/admin` via `revalidatePath()`.

---

## 5. Design System & UI Implementation

- **Typography & Palette ([globals.css](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/globals.css)):**
  - Display serif: `Georgia, serif` with tight negative letter-spacing (`-0.05em` to `-0.065em`); body sans: `Arial, Helvetica, sans-serif`.
  - Palette variables: `--ink: #26372d`, `--green: #294333`, `--green-deep: #1e3227`, `--cream: #f7f4eb`, `--paper: #fffdf8`, `--sand: #e9e3d4`, `--gold: #d8ad5a`.
  - Although `@import "tailwindcss";` is present at line 1 of `globals.css`, **zero Tailwind utility classes are used** in TSX components—all styling is custom semantic CSS (`globals.css` and `admin.css`).
- **Product Visuals ([product-art.tsx](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/components/product-art.tsx)):**
  - If `product.images[0]` exists, renders a background-image cover photo (`product-art--photo`).
  - Otherwise, renders a CSS-drawn glass oil bottle colored by `product.colour` (`gold | green | rose | amber`) with decorative CSS seed shapes.

---

## 6. Environment Variables & CI

- **Environment Variables ([.env.example](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/.env.example)):**
  - `NEXT_PUBLIC_SITE_URL` *(canonical URL for metadata/robots/sitemap; falls back to `VERCEL_URL` then `https://example.com`)*
  - `NEXT_PUBLIC_BUSINESS_PHONE` *(defaults to `8446361002`)*
  - `NEXT_PUBLIC_BUSINESS_WHATSAPP` *(defaults to `918446361002`)*
  - `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **CI Pipeline ([ci.yml](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/.github/workflows/ci.yml)):**
  - Runs on `push` / `pull_request` to `main` using Node 22: `npm install` → `npm run lint` → `npm run typecheck` → `npm run build`.
  - No automated test suite (e.g., Jest/Vitest/Playwright) exists yet.

---

## 7. Observations, Technical Debt & Next Integration Points

1. **Brand Identity Sync Needed:**
   - [originals-symbol.svg](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/originals-symbol.svg) is currently at the repo root and **not yet integrated**.
   - [brand-mark.tsx](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/components/brand-mark.tsx) and [icon.svg](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/icon.svg) still render the legacy teardrop icon.
   - [product-art.tsx](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/components/product-art.tsx) bottle label still displays `"YOUR OIL BRAND"` instead of `"ORIGINALS"`.
   - [README.md](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/README.md) still lists `"Temporary brand label: Your Oil Brand"`.
2. **Unconfigured Supabase on `/admin` Routes:**
   - [admin/layout.tsx](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/admin/layout.tsx) and `/admin/login` check `isSupabaseConfigured()`, **but** `/admin`, `/admin/products`, `/admin/products/new`, `/admin/products/[id]`, and `/admin/categories` call `createClient()` unconditionally, which will throw if env vars are missing instead of redirecting to `/admin/setup`.
3. **Storage RLS Policy Compatibility (`0001_admin_catalogue.sql` lines 18–19):**
   - Storage `UPDATE`/`DELETE` policies check `owner=auth.uid()::text`. On recent Supabase Storage schemas, `owner` is `uuid` while `owner_id` is `text`—which can cause SQL errors or permission mismatches during `removeStoredImages()` unless written as `owner_id = auth.uid()::text` (or `owner = auth.uid()`).
4. **Category Management Limitations:**
   - [CategoryManager](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/admin/categories/manager.tsx) supports adding/upserting categories only (no rename or delete), and `products.category` is an unlinked `text` column.
5. **Product Image Gallery & Reordering:**
   - Multiple images can be uploaded and stored in `products.images`, **but** the public [ProductPage](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/products/[slug]/page.tsx) and [ProductArt](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/components/product-art.tsx) only display `images[0]` (the cover photo); secondary images are not shown on the product detail page, and images cannot be reordered without removing and re-uploading.
6. **Dead CSS:**
   - [globals.css](file:///c:/Users/sarth/Desktop/Workspace/oil-brand/src/app/globals.css) retains `.enquiry-card` / `.form-grid` / `.form-feedback` rules from an earlier enquiry form that was removed in favor of `ContactActions`.
