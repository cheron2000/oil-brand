create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  phone text not null check (char_length(phone) between 10 and 16),
  product_slug text not null,
  quantity text,
  locality text not null,
  message text,
  source text not null default 'website',
  status text not null default 'new'
    check (status in ('new', 'contacted', 'interested', 'converted', 'not_interested')),
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);
alter table public.leads enable row level security;

-- No anon/authenticated policies are created intentionally.
-- Public submissions are inserted by the server API using the service-role key.
-- Never expose the service-role key in browser code.
