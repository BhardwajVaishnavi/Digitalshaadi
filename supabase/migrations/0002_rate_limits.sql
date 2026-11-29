-- Rate limiting for the public endpoints (order creation, upsell leads).
-- Run after 0001_init.sql.
--
-- Fixed-window counters kept in Postgres, so no extra service is needed.
-- The app calls hit_rate_limit() once per request; it counts the hit and says
-- whether the caller is still within the limit.

create table if not exists rate_limits (
  key text not null,                 -- e.g. 'order:ip:203.0.113.7'
  window_start timestamptz not null, -- start of the fixed window this row counts
  count integer not null default 0,
  primary key (key, window_start)
);
alter table rate_limits enable row level security;

create or replace function hit_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_window timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  v_count integer;
begin
  insert into rate_limits as r (key, window_start, count)
  values (p_key, v_window, 1)
  on conflict (key, window_start) do update set count = r.count + 1
  returning r.count into v_count;

  -- Housekeeping: roughly one call in fifty clears counters older than a day.
  if random() < 0.02 then
    delete from rate_limits where window_start < now() - interval '1 day';
  end if;

  return v_count <= p_limit;
end;
$$;

-- Only the server (service role) may call it.
revoke all on function hit_rate_limit(text, integer, integer) from public;
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then
    grant execute on function hit_rate_limit(text, integer, integer) to service_role;
  end if;
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke all on function hit_rate_limit(text, integer, integer) from anon, authenticated;
  end if;
end;
$$;
