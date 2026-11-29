-- digitalshaadicards.com — lean MVP schema.
-- Run once in the Supabase SQL editor (or with `supabase db push`).

create extension if not exists pgcrypto;

-- One row per filled-in wedding ("fill-once" payload) captured at checkout.
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  template_slug text not null,
  data jsonb not null,                    -- validated WeddingData (see src/lib/schema.ts)
  contact_name text not null,
  phone text not null,                    -- 10-digit Indian mobile, no country code
  email text,
  whatsapp_consent boolean not null default false,
  tracking jsonb not null default '{}',   -- utm params, fbp/fbc, source url
  created_at timestamptz not null default now()
);
create index if not exists projects_phone_idx on projects (phone);

-- Every payment attempt: digital bundles and the print sample kit.
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects (id),
  access_token text not null,             -- secret in the order link; there are no user accounts
  product text not null check (product in ('STARTER', 'BUNDLE', 'PREMIUM', 'PRINT_SAMPLE_KIT')),
  bumps text[] not null default '{}',
  amount_paise integer not null check (amount_paise > 0),
  status text not null default 'CREATED' check (status in ('CREATED', 'PAID')),
  cashfree_order_id text not null unique,
  cf_payment_id text unique,
  paid_at timestamptz,
  fulfilment text not null default 'PENDING'
    check (fulfilment in ('PENDING', 'RENDERING', 'VIDEO_PENDING', 'DELIVERED', 'MANUAL', 'FAILED')),
  fulfil_started_at timestamptz,
  fulfil_attempts integer not null default 0,
  deliverables jsonb not null default '[]',
  meta jsonb not null default '{}',       -- shipping address, parent order, etc.
  created_at timestamptz not null default now()
);
create index if not exists orders_project_idx on orders (project_id);
create index if not exists orders_status_created_idx on orders (status, created_at desc);

-- Upsell pipeline worked by the sales team.
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references projects (id),
  order_id uuid references orders (id),
  kind text not null check (kind in ('PRINT_SAMPLE', 'PRINT_CARDS', 'GIFT_BOX', 'PRODUCTION', 'ADDON')),
  details jsonb not null default '{}',
  score integer not null default 0,
  status text not null default 'NEW',     -- NEW | CONTACTED | QUOTE_SENT | WON | LOST | SAMPLE_PAID
  created_at timestamptz not null default now()
);
create index if not exists leads_created_idx on leads (created_at desc);

-- Lock everything down: the app talks to the database only through the service role key.
alter table projects enable row level security;
alter table orders enable row level security;
alter table leads enable row level security;

-- Storage: finished files are private (served through short-lived signed links);
-- couple photos are public at unguessable paths so the renderer can load them.
insert into storage.buckets (id, name, public) values ('deliverables', 'deliverables', false)
  on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('uploads', 'uploads', true)
  on conflict (id) do nothing;
