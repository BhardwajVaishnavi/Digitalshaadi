-- Customer accounts (email-code login), versions of an order, and 60-day file retention.
-- Run after 0004_lead_value.sql.

-- One account per email address. Created at checkout or at first login.
create table if not exists accounts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,            -- always stored lowercase
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

-- One-time login codes. Only a keyed hash of the code is stored.
create table if not exists login_codes (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  code_hash text not null,
  expires_at timestamptz not null,
  attempts integer not null default 0,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists login_codes_email_idx on login_codes (email, created_at desc);

-- Logged-in browsers. Only a hash of the session token is stored.
create table if not exists sessions (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references accounts (id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table projects add column if not exists account_id uuid references accounts (id);
create index if not exists projects_account_idx on projects (account_id);

alter table orders
  add column if not exists version integer not null default 1,   -- current version of the invitation
  add column if not exists expires_at timestamptz,               -- files are removed after this
  add column if not exists files_deleted_at timestamptz;

-- Earlier versions of an order: what it said and its files, kept until the order expires.
create table if not exists order_versions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders (id),
  version integer not null,
  data jsonb not null,
  template_slug text not null,
  deliverables jsonb not null default '[]',
  replaced_by text not null default 'customer' check (replaced_by in ('customer', 'team')),
  created_at timestamptz not null default now(),
  unique (order_id, version)
);

alter table accounts enable row level security;
alter table login_codes enable row level security;
alter table sessions enable row level security;
alter table order_versions enable row level security;

-- Bring existing data into the new shape.
insert into accounts (email)
  select distinct lower(email) from projects where email is not null and email <> ''
  on conflict (email) do nothing;
update projects p set account_id = a.id from accounts a where p.account_id is null and lower(p.email) = a.email;
update orders set expires_at = paid_at + interval '60 days' where paid_at is not null and expires_at is null;
