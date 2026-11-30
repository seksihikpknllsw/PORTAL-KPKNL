-- Lot lelang (publik, hanya yang is_published)
create table if not exists public.lots (
  id uuid primary key default gen_random_uuid(),
  lot_number text not null unique,
  title text not null,
  description text not null default '',
  location text not null,
  image_url text not null,
  status text not null default 'open' check (status in ('open', 'closed')),
  limit_value bigint not null check (limit_value >= 0),
  deposit bigint not null check (deposit >= 0),
  deadline timestamptz not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists lots_published_deadline_idx on public.lots (is_published, deadline);

alter table public.lots enable row level security;

create policy "Publik dapat melihat lot terbit"
  on public.lots for select to anon, authenticated
  using (is_published = true);
