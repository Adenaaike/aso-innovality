-- ASO Innovality: database structure
-- Matches the live Supabase database as read on 3 December 2026.
--
-- This file is a record of the database, and a way to rebuild it from nothing in a new,
-- empty Supabase project (SQL Editor, paste, Run). Do NOT run it on the live database:
-- the tables already exist there, so it would stop with "already exists" errors.
-- It creates structure only; content (projects, articles, prices) is not included.

-- ── Admin access ───────────────────────────────────────────
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid())
$$;

-- ── Portfolio ──────────────────────────────────────────────
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  sort_order integer default 0
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  client text,
  year integer,
  category_id uuid references public.categories (id) on delete set null,
  overview text,
  challenge text,
  concept text,
  process text,
  deliverables text[] not null default '{}',
  cover_url text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  role text,
  location text,
  industry text,
  duration text,
  summary text,
  outcome text,
  services text[] not null default '{}',
  palette jsonb not null default '[]',
  execution jsonb not null default '[]',
  tags text[] not null default '{}',
  seo_title text,
  seo_description text
);

create table public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects (id) on delete cascade,
  url text not null,
  alt text not null default '',
  kind text not null default 'full' check (kind in ('full', 'mockup', 'detail', 'before', 'after')),
  sort_order integer not null default 0,
  caption text
);

-- ── Writing ────────────────────────────────────────────────
-- journal_posts is the Journal. articles is the older table it replaced; it is kept but unused by the pages.
create table public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  body text not null default '',
  cover_url text,
  category text not null default 'design' check (category in ('design', 'web', 'ai', 'process')),
  published boolean not null default false,
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  body text,
  category text,
  cover_url text,
  featured boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- ── Site content ───────────────────────────────────────────
create table public.site_settings (
  key text primary key,
  value jsonb not null
);

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  hub text not null default 'general' check (hub in ('general', 'design', 'web', 'ai'))
);

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tagline text,
  price_from text,
  features text[] not null default '{}',
  highlighted boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  name text not null,
  role text,
  organisation text,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── Price calculators ──────────────────────────────────────
create table public.calc_steps (
  id uuid primary key default gen_random_uuid(),
  calculator text not null check (calculator in ('design', 'web', 'ai')),
  title text not null,
  kind text not null default 'single' check (kind in ('single', 'multi', 'quantity')),
  none_label text,
  none_note text,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.calc_options (
  id uuid primary key default gen_random_uuid(),
  step_id uuid not null references public.calc_steps (id) on delete cascade,
  name text not null,
  description text,
  price_usd numeric,
  price_ngn numeric, -- Naira price for clients in Nigeria (added Dec 2026)
  unit text,
  features text[] not null default '{}',
  billing text not null default 'one_off' check (billing in ('one_off', 'monthly')),
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ── Enquiries (contact form and Start your project) ────────
-- Visitors never write here directly: the server checks each enquiry, then saves it with the secret key.
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  company text,
  project_type text not null,
  budget text,
  description text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Contact form rate limit: one row per message, keyed by a scrambled visitor code
create table public.contact_limits (
  id bigserial primary key,
  visitor_hash text not null,
  created_at timestamptz not null default now()
);
create index contact_limits_visitor_idx on public.contact_limits (visitor_hash, created_at desc);

-- ── Idea Wall ──────────────────────────────────────────────
create table public.idea_wall (
  id uuid primary key default gen_random_uuid(),
  color text not null check (color ~ '^#[0-9A-F]{6}$'),
  label text check (label is null or char_length(label) <= 20),
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index idea_wall_created_idx on public.idea_wall (created_at desc);

-- One colour per visitor per day
create table public.wall_limits (
  visitor_hash text not null,
  day date not null,
  primary key (visitor_hash, day)
);

-- ── Security rules (Row Level Security) ────────────────────
-- On for every table. The public can read published content; only admins can change anything.
-- contact_limits and wall_limits have no rules on purpose: only the server (secret key) can use them.
alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.journal_posts enable row level security;
alter table public.articles enable row level security;
alter table public.site_settings enable row level security;
alter table public.faqs enable row level security;
alter table public.packages enable row level security;
alter table public.testimonials enable row level security;
alter table public.calc_steps enable row level security;
alter table public.calc_options enable row level security;
alter table public.enquiries enable row level security;
alter table public.contact_limits enable row level security;
alter table public.idea_wall enable row level security;
alter table public.wall_limits enable row level security;

create policy "self read admin" on public.admins for select using (user_id = auth.uid());

create policy "read categories" on public.categories for select using (true);
create policy "admin categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());

create policy "read projects" on public.projects for select using (published or public.is_admin());
create policy "admin projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());

create policy "read images" on public.project_images for select using (
  exists (select 1 from public.projects p where p.id = project_images.project_id and (p.published or public.is_admin()))
);
create policy "admin images" on public.project_images for all using (public.is_admin()) with check (public.is_admin());

create policy "read published journal posts" on public.journal_posts for select using (published or public.is_admin());
create policy "admin journal posts" on public.journal_posts for all using (public.is_admin()) with check (public.is_admin());

create policy "read articles" on public.articles for select using (
  (published_at is not null and published_at <= now()) or public.is_admin()
);
create policy "admin articles" on public.articles for all using (public.is_admin()) with check (public.is_admin());

create policy "read settings" on public.site_settings for select using (true);
create policy "admin settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "read published faqs" on public.faqs for select using (published or public.is_admin());
create policy "admin faqs" on public.faqs for all using (public.is_admin()) with check (public.is_admin());

create policy "read published packages" on public.packages for select using (published or public.is_admin());
create policy "admin packages" on public.packages for all using (public.is_admin()) with check (public.is_admin());

create policy "read published testimonials" on public.testimonials for select using (published or public.is_admin());
create policy "admin testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

create policy "read published calc steps" on public.calc_steps for select using (published or public.is_admin());
create policy "admin calc steps" on public.calc_steps for all using (public.is_admin()) with check (public.is_admin());

create policy "read published calc options" on public.calc_options for select using (published or public.is_admin());
create policy "admin calc options" on public.calc_options for all using (public.is_admin()) with check (public.is_admin());

create policy "read published wall" on public.idea_wall for select using (published or public.is_admin());
create policy "admin wall" on public.idea_wall for all using (public.is_admin()) with check (public.is_admin());

-- Enquiries: admins can read them and change their status. There is no delete rule yet,
-- so deleting from /admin does not work; delete test enquiries in Supabase Table Editor.
create policy "admin read enquiries" on public.enquiries for select using (public.is_admin());
create policy "admin update enquiries" on public.enquiries for update using (public.is_admin());

-- ── Image storage ──────────────────────────────────────────
-- A public bucket: anyone can view images, only admins can upload, change or delete them.
insert into storage.buckets (id, name, public) values ('portfolio', 'portfolio', true)
on conflict (id) do nothing;
create policy "admin upload" on storage.objects for insert with check (bucket_id = 'portfolio' and public.is_admin());
create policy "admin modify" on storage.objects for update using (bucket_id = 'portfolio' and public.is_admin());
create policy "admin delete" on storage.objects for delete using (bucket_id = 'portfolio' and public.is_admin());
