-- Add a cover image to each event category.
-- Run after 003_open_reviews.sql.

alter table categories
  add column if not exists image_url text;
