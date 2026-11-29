-- Invoices: one per paid order, numbered without gaps within each financial year.
-- Run after 0006_follow_ups.sql.

create table if not exists invoice_counters (
  financial_year text primary key,   -- e.g. '26-27'
  last_number integer not null default 0
);

create table if not exists invoices (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references orders (id),
  number text not null unique,        -- e.g. DSC/26-27/00042
  financial_year text not null,
  kind text not null check (kind in ('TAX_INVOICE', 'RECEIPT')),
  issued_at timestamptz not null default now(),
  data jsonb not null                 -- everything printed on it, frozen at issue (seller, buyer, lines, tax)
);
create index if not exists invoices_issued_idx on invoices (issued_at desc);

alter table invoice_counters enable row level security;
alter table invoices enable row level security;

-- Reserve the next number for a financial year. Atomic, so two payments at the same moment
-- never get the same number.
create or replace function next_invoice_number(p_financial_year text)
returns integer
language sql
security definer
set search_path = public
as $$
  insert into invoice_counters as c (financial_year, last_number) values (p_financial_year, 1)
  on conflict (financial_year) do update set last_number = c.last_number + 1
  returning last_number;
$$;

revoke all on function next_invoice_number(text) from public;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function next_invoice_number(text) to service_role;
  end if;
end;
$$;
