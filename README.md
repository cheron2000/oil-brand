# Oil Brand Website

Lead-generation website for an edible oil business based in Pune, Maharashtra.

## Product direction
A product showcase and enquiry website. No cart, checkout, online payments, customer accounts or automated order processing. Visitors browse products, submit an enquiry, or contact the business by phone/WhatsApp. The business follows up manually.

## Stack
- Next.js 16 App Router, React 19 and TypeScript
- Tailwind CSS 4 via PostCSS
- Supabase Postgres for lead storage
- Resend for email notifications

## Local setup
1. Use Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and configure it.
4. Apply `supabase/migrations/0001_create_leads.sql` to Supabase.
5. Run `npm run dev`.
6. Verify with `npm run typecheck`, `npm run lint` and `npm run build`.

## Environment
Set NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_BUSINESS_PHONE, NEXT_PUBLIC_BUSINESS_WHATSAPP, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, LEADS_NOTIFICATION_EMAIL and LEADS_FROM_EMAIL.

Keep database and email keys server-side only. Never use NEXT_PUBLIC_ with the Supabase service-role key.

## Current business configuration
- Temporary brand label: Your Oil Brand
- Location: Pune, Maharashtra, India
- Phone / WhatsApp: 8446391002
- Pack sizes: Custom
- Products: Almond, safflower, sunflower and soybean oils
- Prices: Not supplied; no prices are invented in the UI
- FSSAI status: Not verified; no licence claim is made
- Domain: Not purchased/configured

## Not yet implemented
The authenticated admin dashboard, admin CSV export, CAPTCHA/production rate limiting, verified street address and Google Business Profile details, real product photography, final brand name/domain/prices, and verified FSSAI/product-label information.

The public enquiry form must not be treated as production-ready until Supabase and Resend are configured. Add production rate limiting and a CAPTCHA/Turnstile challenge before broad public launch.
