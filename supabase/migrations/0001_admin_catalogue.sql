create extension if not exists pgcrypto;
create table if not exists public.categories(id uuid primary key default gen_random_uuid(),name text not null,slug text not null unique,created_at timestamptz not null default now());
create table if not exists public.products(
 id uuid primary key default gen_random_uuid(),slug text not null unique,name text not null,category text not null,
 summary text not null default '',description text not null default '',colour text not null default 'gold' check(colour in('gold','green','rose','amber')),
 pack_sizes text[] not null default '{}',price numeric(12,2),price_unit text not null default 'litre',extraction_note text not null default '',
 status text not null default 'draft' check(status in('draft','published')),images jsonb not null default '[]'::jsonb,
 created_at timestamptz not null default now(),updated_at timestamptz not null default now());
create index if not exists products_status_updated_idx on public.products(status,updated_at desc);
create or replace function public.set_updated_at() returns trigger language plpgsql as $$ begin new.updated_at=now();return new;end;$$;
drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at before update on public.products for each row execute function public.set_updated_at();
alter table public.categories enable row level security; alter table public.products enable row level security;
drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories" on public.categories for select using(true);
drop policy if exists "Authenticated admins manage categories" on public.categories;
create policy "Authenticated admins manage categories" on public.categories for all to authenticated using(true) with check(true);
drop policy if exists "Public can read published products" on public.products;
create policy "Public can read published products" on public.products for select using(status='published' or auth.role()='authenticated');
drop policy if exists "Authenticated admins manage products" on public.products;
create policy "Authenticated admins manage products" on public.products for all to authenticated using(true) with check(true);
insert into public.categories(name,slug) values('Nut oil','nut-oil'),('Seed oil','seed-oil'),('Cooking oil','cooking-oil') on conflict(slug) do nothing;
insert into public.products(slug,name,category,summary,description,colour,pack_sizes,price,price_unit,extraction_note,status) values
('almond-oil','Almond Oil','Nut oil','Almond oil with product details and pack options confirmed directly with our team.','Ask us about our almond oil, available pack options and current pricing. We will confirm product specifications and availability directly.','rose',array['Custom pack sizes'],null,'litre','Contact us to confirm the extraction and processing details for this product.','published'),
('safflower-oil','Safflower Oil','Seed oil','Safflower oil with clear product information and pack options.','Explore our safflower oil and contact us for current pricing, available pack sizes and product specifications.','gold',array['Custom pack sizes'],null,'litre','Contact us to confirm the extraction and processing details for this product.','published'),
('sunflower-oil','Sunflower Oil','Seed oil','Sunflower oil with straightforward product information and direct customer support.','Ask about our sunflower oil for current pricing, custom pack sizes and availability. Our team will help before you decide.','amber',array['Custom pack sizes'],null,'litre','Contact us to confirm the extraction and processing details for this product.','published'),
('soybean-oil','Soybean Oil','Seed oil','Soybean oil with pricing and packaging details shared directly by our team.','Contact us to enquire about soybean oil, available pack options, product specifications and current availability.','green',array['Custom pack sizes'],null,'litre','Contact us to confirm the extraction and processing details for this product.','published') on conflict(slug) do nothing;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('product-images','product-images',true,5242880,array['image/jpeg','image/png','image/webp','image/avif']) on conflict(id) do update set public=true,file_size_limit=5242880,allowed_mime_types=array['image/jpeg','image/png','image/webp','image/avif'];
drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images" on storage.objects for select using(bucket_id='product-images');
drop policy if exists "Authenticated admins upload product images" on storage.objects;
create policy "Authenticated admins upload product images" on storage.objects for insert to authenticated with check(bucket_id='product-images' and (storage.foldername(name))[1]=auth.uid()::text);
drop policy if exists "Authenticated admins update own product images" on storage.objects;
create policy "Authenticated admins update own product images" on storage.objects for update to authenticated using(bucket_id='product-images' and owner=auth.uid()) with check(bucket_id='product-images' and owner=auth.uid());
drop policy if exists "Authenticated admins delete own product images" on storage.objects;
create policy "Authenticated admins delete own product images" on storage.objects for delete to authenticated using(bucket_id='product-images' and owner=auth.uid());
