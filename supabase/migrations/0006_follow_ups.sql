-- Email follow-ups: remember which orders have already had a checkout reminder
-- or a "files will be removed soon" notice, so each is sent once.
-- Run after 0005_accounts.sql.

alter table orders
  add column if not exists reminded_at timestamptz,
  add column if not exists expiry_notice_at timestamptz;
