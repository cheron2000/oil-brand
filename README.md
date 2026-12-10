# Oil Brand Website

Product showcase and direct-contact website for an edible oil business based in Pune, Maharashtra.

## Stack
- Next.js 16 App Router, React 19 and TypeScript
- Supabase Auth for administrator login
- Supabase PostgreSQL for product and category records
- Supabase Storage for product photographs
- Vercel hosting and automatic GitHub deployments

## Public website
Visitors can browse published products and contact the business directly by phone or WhatsApp. There is no cart, checkout or online payment flow.

## Admin dashboard
Open `/admin` on the deployed website.

Administrators can:
- Sign in with a Supabase Auth account (public sign-up is not enabled).
- Create, edit and delete products.
- Save products as drafts or publish them.
- Upload multiple product images (JPG, PNG, WebP or AVIF; max 5 MB each).
- Set the first uploaded image as the product cover.
- Manage product categories.
- Set pack sizes, optional price, product descriptions and processing notes.

Only published products are visible on the public catalogue. Draft products remain private to authenticated administrators.

## Supabase setup
1. Create a Supabase project at https://supabase.com/.
2. Open SQL Editor and run `supabase/migrations/0001_admin_catalogue.sql`.
3. In Supabase Project Settings → API, copy the Project URL and anon/publishable key.
4. In Vercel → Project → Settings → Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Add both variables to Production, Preview and Development, then redeploy.
6. In Supabase Authentication → Users, create your administrator user manually. Do not enable public sign-ups.
7. Visit `/admin/login` and sign in.

The SQL migration creates the catalogue tables, seeds the four existing products and creates the public product-images bucket with row-level security policies.

## Local setup
1. Use Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and configure the variables.
4. Run `npm run dev`.
5. Verify with `npm run typecheck`, `npm run lint` and `npm run build`.

## Environment variables
- `NEXT_PUBLIC_SITE_URL`: canonical website URL
- `NEXT_PUBLIC_BUSINESS_PHONE`: phone number without country code
- `NEXT_PUBLIC_BUSINESS_WHATSAPP`: WhatsApp number with country code 91
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase anon/publishable key

Never add the Supabase service-role key to a `NEXT_PUBLIC_*` variable or commit secrets to GitHub.

## Current business configuration
- Temporary brand label: Your Oil Brand
- Location: Pune, Maharashtra, India
- Phone / WhatsApp: 8446361002
- Pack sizes: Custom until confirmed
- Products: Almond, safflower, sunflower and soybean oils
- Prices: Not supplied; no prices are invented
- FSSAI status: Not verified; no licence claim is made
- Domain: Not purchased/configured

Replace illustrative homepage visuals with genuine product photography and verify all product-label, processing and FSSAI claims before publishing.
