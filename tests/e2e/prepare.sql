-- Minimal pieces of a Supabase database that the migrations expect, for a plain local Postgres.
create schema if not exists storage;
create table if not exists storage.buckets (id text primary key, name text, public boolean);
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'service_role') then create role service_role; end if;
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated; end if;
end;
$$;
