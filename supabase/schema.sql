-- Run this SQL in your Supabase Project -> SQL Editor

create table if not exists public.schemes (
  id text primary key,
  slug text not null,
  title jsonb not null,
  short_desc jsonb not null,
  benefit jsonb not null,
  category text not null,
  level text not null check (level in ('central', 'state')),
  states text[] not null default '{"ALL"}',
  eligibility jsonb not null,
  documents text[] not null default '{}',
  apply_portal_name text not null,
  apply_url text not null,
  offline_center jsonb not null,
  steps jsonb not null,
  deadline jsonb not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.certificate_guides (
  id text primary key,
  category text not null check (category in ('certificates', 'ration_id', 'welfare_cards')),
  title jsonb not null,
  office jsonb not null,
  documents jsonb not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.schemes enable row level security;
alter table public.certificate_guides enable row level security;

-- Public read access for active items
create policy "Public can read active schemes"
  on public.schemes for select
  using (is_active = true);

create policy "Public can read active certificate guides"
  on public.certificate_guides for select
  using (is_active = true);

-- Authenticated admin users can manage all rows
create policy "Authenticated users can manage schemes"
  on public.schemes for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users can manage certificate guides"
  on public.certificate_guides for all
  to authenticated
  using (true)
  with check (true);
