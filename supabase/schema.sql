create extension if not exists "pgcrypto";

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('income', 'pending', 'expense')),
  name text not null,
  concept text not null,
  amount numeric(12, 2) not null check (amount >= 0),
  total_amount numeric(12, 2),
  current_balance numeric(12, 2),
  open_date timestamptz,
  last_payment_date timestamptz,
  status text check (status in ('pending', 'paid')),
  notes text,
  created_at timestamptz not null default now()
);

alter table public.transactions enable row level security;

create policy "single user full access"
on public.transactions
for all
using (true)
with check (true);

create index if not exists transactions_created_at_idx
  on public.transactions (created_at desc);

create index if not exists transactions_type_idx
  on public.transactions (type);

create index if not exists transactions_status_idx
  on public.transactions (status);
