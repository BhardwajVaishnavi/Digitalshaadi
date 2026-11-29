-- Automatic video rendering: track each order's video separately from its images and PDF.
-- Run after 0002_rate_limits.sql.

alter table orders
  add column if not exists video_status text not null default 'PENDING'
    check (video_status in ('PENDING', 'RENDERING', 'DONE', 'FAILED')),
  add column if not exists video_started_at timestamptz,
  add column if not exists video_attempts integer not null default 0;
