# Oil Brand Website

Product showcase and direct-contact website for an edible oil business based in Pune, Maharashtra.

## Product direction
Visitors browse the product range and contact the business directly by phone or WhatsApp for pricing, pack sizes and availability. There is no cart, checkout, online payment, customer account, enquiry database or admin dashboard.

## Stack
- Next.js 16 App Router, React 19 and TypeScript
- Tailwind CSS 4 via PostCSS
- Direct `tel:` and WhatsApp links; no backend service required for enquiries

## Local setup
1. Use Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set the site URL and contact numbers if needed.
4. Run `npm run dev`.
5. Verify with `npm run typecheck`, `npm run lint` and `npm run build`.

## Environment
- `NEXT_PUBLIC_SITE_URL`: canonical website URL
- `NEXT_PUBLIC_BUSINESS_PHONE`: phone number without country code
- `NEXT_PUBLIC_BUSINESS_WHATSAPP`: WhatsApp number with country code 91

No Supabase, Resend, API secrets or database migrations are needed for the current direct-contact flow.

## Current business configuration
- Temporary brand label: Your Oil Brand
- Location: Pune, Maharashtra, India
- Phone / WhatsApp: 8446361002
- Pack sizes: Custom
- Products: Almond, safflower, sunflower and soybean oils
- Prices: Not supplied; no prices are invented in the UI
- FSSAI status: Not verified; no licence claim is made
- Domain: Not purchased/configured

## Before launch
Replace illustrative product visuals with real product photography, confirm the final brand name/domain/prices, and verify product-label and FSSAI information before publishing any claims.
