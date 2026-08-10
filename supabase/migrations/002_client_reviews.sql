-- Client-submitted reviews, gated to completed bookings.
-- Run this in the Supabase SQL editor after schema.sql / storage.sql.

alter table testimonials
  add column if not exists booking_id uuid unique references bookings (id) on delete set null;

update testimonials set rating = 5 where rating is null;

alter table testimonials
  alter column rating set not null;

-- Public-safe view: exposes only what's needed to validate + label a review
-- link, none of the client's contact details from the underlying bookings row.
-- Views default to the owner's privileges (not the caller's), so this bypasses
-- the bookings table's RLS for exactly these columns/rows.
create or replace view public_completed_bookings as
select
  b.id,
  b.event_date,
  dp.title as decor_title,
  dp.category_id
from bookings b
left join decor_packages dp on dp.id = b.decor_package_id
where b.status = 'completed';

grant select on public_completed_bookings to anon, authenticated;

create policy "public insert reviews for completed bookings"
  on testimonials for insert
  with check (
    booking_id is not null
    and exists (select 1 from public_completed_bookings v where v.id = booking_id)
  );
