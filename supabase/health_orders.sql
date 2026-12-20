-- 1. Create the health_orders table
create table if not exists public.health_orders (
  id uuid primary key default gen_random_uuid(),
  product_name text not null,
  pack text not null,
  first_name text not null,
  last_name text not null,
  phone text not null,
  whatsapp_phone text,
  address text not null,
  state text not null,
  country text not null default 'Nigeria',
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Helpful indexes for viewing/filtering orders
create index if not exists idx_health_orders_created_at
  on public.health_orders (created_at desc);

create index if not exists idx_health_orders_status
  on public.health_orders (status);

create index if not exists idx_health_orders_country
  on public.health_orders (country);

-- 3. Auto-update updated_at on row edits
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_health_orders_updated_at on public.health_orders;
create trigger trg_health_orders_updated_at
before update on public.health_orders
for each row
execute function public.set_updated_at();

-- 4. Enable Row Level Security (RLS)
alter table public.health_orders enable row level security;

-- Allow public storefront visitors (anon key) to submit new orders only.
-- They cannot read, update, or delete other customers' orders.
drop policy if exists "Allow public order inserts" on public.health_orders;
create policy "Allow public order inserts"
  on public.health_orders
  for insert
  to anon, authenticated
  with check (true);

