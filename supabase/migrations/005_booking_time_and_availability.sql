-- Add an event time to bookings, and a public-safe view of already-booked
-- dates so the booking form can flag unavailable dates.
-- Run after 004_category_images.sql.

alter table bookings
  add column if not exists event_time time;

-- Exposes only the dates of confirmed (approved) bookings — no client PII —
-- so the public booking form can warn about/​block already-booked dates.
create or replace view public_booked_dates as
select distinct event_date
from bookings
where status = 'approved';

grant select on public_booked_dates to anon, authenticated;
