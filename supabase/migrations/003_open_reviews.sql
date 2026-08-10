-- Allow open (non-booking-gated) review submissions, e.g. from offline/local
-- clients who never booked through the site. Run after 002_client_reviews.sql.

create policy "public insert open reviews"
  on testimonials for insert
  with check (booking_id is null);
