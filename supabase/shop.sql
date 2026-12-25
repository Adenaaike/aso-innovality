-- ── Shop ───────────────────────────────────────────────────
-- Run this once in Supabase → SQL Editor. It only adds new things; it changes nothing you already have.

-- What visitors see. status: hidden (only you), coming_soon (shown, can't be bought), live (on sale)
create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  kind text not null default 'PDF',
  tagline text,
  description text,
  includes text[] not null default '{}',
  price_ngn integer check (price_ngn is null or price_ngn >= 100),
  price_usd numeric check (price_usd is null or price_usd >= 0), -- shown as a guide for buyers abroad
  cover_url text,
  images text[] not null default '{}',
  status text not null default 'hidden' check (status in ('hidden', 'coming_soon', 'live')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- The file each buyer gets. Kept apart from products so visitors can never look it up.
create table public.product_files (
  product_id uuid primary key references public.products (id) on delete cascade,
  path text not null,
  name text not null,
  size bigint not null default 0,
  updated_at timestamptz not null default now()
);

-- One row per checkout. Only the server (secret key) writes here, after checking with Paystack.
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  product_id uuid references public.products (id) on delete set null,
  product_title text not null,
  email text not null,
  amount_ngn integer not null,
  status text not null default 'pending' check (status in ('pending', 'paid')),
  download_token text not null unique,
  downloads integer not null default 0,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
create index orders_created_idx on public.orders (created_at desc);
create index orders_email_idx on public.orders (email, created_at desc);

-- Security rules
alter table public.products enable row level security;
alter table public.product_files enable row level security;
alter table public.orders enable row level security;

create policy "read visible products" on public.products for select using (status <> 'hidden' or public.is_admin());
create policy "admin products" on public.products for all using (public.is_admin()) with check (public.is_admin());
create policy "admin product files" on public.product_files for all using (public.is_admin()) with check (public.is_admin());
create policy "admin read orders" on public.orders for select using (public.is_admin());
create policy "admin update orders" on public.orders for update using (public.is_admin()) with check (public.is_admin());

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.product_files to authenticated;
grant select on public.orders to authenticated;
grant update (downloads) on public.orders to authenticated; -- you can only reset the download count
revoke insert, update, delete, truncate on public.orders from anon;
revoke all on public.product_files from anon;
revoke select on public.orders from anon;
grant all on public.products, public.product_files, public.orders to service_role;

-- A private place for the files you sell. Nobody can open these without a paid order.
insert into storage.buckets (id, name, public) values ('product-files', 'product-files', false)
on conflict (id) do nothing;
create policy "admin read product files" on storage.objects for select using (bucket_id = 'product-files' and public.is_admin());
create policy "admin add product files" on storage.objects for insert with check (bucket_id = 'product-files' and public.is_admin());
create policy "admin change product files" on storage.objects for update using (bucket_id = 'product-files' and public.is_admin());
create policy "admin delete product files" on storage.objects for delete using (bucket_id = 'product-files' and public.is_admin());
