-- Record what a won upsell lead was worth, so the experiment can measure revenue per buyer.
-- Run after 0003_auto_video.sql.

alter table leads
  add column if not exists won_value_paise integer check (won_value_paise is null or won_value_paise >= 0),
  add column if not exists notes text;
