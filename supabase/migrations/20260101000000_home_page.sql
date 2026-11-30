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

-- Tiket layanan (privat: tidak ada policy SELECT untuk anon)
create table if not exists public.service_tickets (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  service_name text not null,
  status text not null default 'Diterima',
  position_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.lots enable row level security;
alter table public.service_tickets enable row level security;

create policy "Publik dapat melihat lot terbit"
  on public.lots for select to anon, authenticated
  using (is_published = true);

-- Pelacakan tiket hanya lewat fungsi ini (cari satu nomor persis, kolom terbatas).
create or replace function public.track_ticket(p_number text)
returns table (ticket_number text, service_name text, status text, position_note text, updated_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select t.ticket_number, t.service_name, t.status, t.position_note, t.updated_at
  from public.service_tickets t
  where t.ticket_number = upper(btrim(p_number))
  limit 1;
$$;

revoke all on function public.track_ticket(text) from public;
grant execute on function public.track_ticket(text) to anon, authenticated;
