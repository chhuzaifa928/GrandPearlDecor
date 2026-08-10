-- Grand Pearl Decor — database schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).

-- ============================================================
-- Extensions
-- ============================================================
create extension if not exists "pgcrypto";

-- ============================================================
-- Admins (whitelist of auth.users allowed into /admin)
-- ============================================================
create table if not exists admin_users (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Categories (Birthday, Barat, Walima, Engagement, Bridal Shower,
-- Nikkah, Mehndi, Corporate Events, Family Events)
-- ============================================================
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  image_url text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Decor packages
-- ============================================================
create type decor_status as enum ('available', 'out_of_stock');

create table if not exists decor_packages (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories (id) on delete restrict,
  slug text not null unique,
  title text not null,
  description text,
  inclusions text[] not null default '{}',
  customization_options text[] not null default '{}',
  base_price numeric(10, 2),
  status decor_status not null default 'available',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists decor_images (
  id uuid primary key default gen_random_uuid(),
  decor_package_id uuid not null references decor_packages (id) on delete cascade,
  url text not null,
  sort_order int not null default 0,
  is_cover boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Bookings
-- ============================================================
create type booking_status as enum ('pending', 'approved', 'rejected', 'completed');

create table if not exists bookings (
  id uuid primary key default gen_random_uuid(),
  decor_package_id uuid references decor_packages (id) on delete set null,
  client_name text not null,
  client_email text not null,
  client_phone text,
  event_date date not null,
  event_time time,
  event_details text,
  status booking_status not null default 'pending',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- Testimonials
-- ============================================================
create table if not exists testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  event_category_id uuid references categories (id) on delete set null,
  booking_id uuid unique references bookings (id) on delete set null,
  content text not null,
  rating smallint not null check (rating between 1 and 5),
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================
-- FAQs
-- ============================================================
create table if not exists faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  sort_order int not null default 0
);

-- ============================================================
-- Site content (CMS: hero text, banners, contact details, promos)
-- key/value store so admins can edit copy without a migration
-- ============================================================
create table if not exists site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- ============================================================
-- updated_at triggers
-- ============================================================
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_decor_packages_updated_at
  before update on decor_packages
  for each row execute function set_updated_at();

create trigger trg_bookings_updated_at
  before update on bookings
  for each row execute function set_updated_at();

create trigger trg_site_content_updated_at
  before update on site_content
  for each row execute function set_updated_at();

-- ============================================================
-- Row Level Security
-- ============================================================
alter table admin_users enable row level security;
alter table categories enable row level security;
alter table decor_packages enable row level security;
alter table decor_images enable row level security;
alter table bookings enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table site_content enable row level security;

create or replace function is_admin()
returns boolean as $$
  select exists (
    select 1 from admin_users where id = auth.uid()
  );
$$ language sql stable security definer;

-- Public (anon) read access to catalog/content tables
create policy "public read categories" on categories for select using (true);
create policy "public read decor_packages" on decor_packages for select using (true);
create policy "public read decor_images" on decor_images for select using (true);
create policy "public read testimonials" on testimonials for select using (true);
create policy "public read faqs" on faqs for select using (true);
create policy "public read site_content" on site_content for select using (true);

-- Public can create bookings, but not read/update/delete them
create policy "public insert bookings" on bookings for insert with check (true);

-- Exposes only the dates of confirmed (approved) bookings — no client PII —
-- so the public booking form can warn about/block already-booked dates.
create or replace view public_booked_dates as
select distinct event_date
from bookings
where status = 'approved';

grant select on public_booked_dates to anon, authenticated;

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

-- Clients can submit a review, but only for their own completed booking
create policy "public insert reviews for completed bookings" on testimonials
  for insert
  with check (
    booking_id is not null
    and exists (select 1 from public_completed_bookings v where v.id = booking_id)
  );

-- Clients who never booked through the site (e.g. offline/local clients)
-- can also submit an open, unlinked review
create policy "public insert open reviews" on testimonials
  for insert
  with check (booking_id is null);

-- Admins have full read/write access to everything
create policy "admin all categories" on categories for all using (is_admin()) with check (is_admin());
create policy "admin all decor_packages" on decor_packages for all using (is_admin()) with check (is_admin());
create policy "admin all decor_images" on decor_images for all using (is_admin()) with check (is_admin());
create policy "admin all bookings" on bookings for all using (is_admin()) with check (is_admin());
create policy "admin all testimonials" on testimonials for all using (is_admin()) with check (is_admin());
create policy "admin all faqs" on faqs for all using (is_admin()) with check (is_admin());
create policy "admin all site_content" on site_content for all using (is_admin()) with check (is_admin());
create policy "admin read admin_users" on admin_users for select using (is_admin());

-- ============================================================
-- Seed the 9 event categories
-- ============================================================
insert into categories (slug, name, sort_order) values
  ('birthday', 'Birthday', 1),
  ('barat', 'Barat', 2),
  ('walima', 'Walima', 3),
  ('engagement', 'Engagement', 4),
  ('bridal-shower', 'Bridal Shower', 5),
  ('nikkah', 'Nikkah', 6),
  ('mehndi', 'Mehndi', 7),
  ('corporate-events', 'Corporate Events', 8),
  ('family-events', 'Family Events', 9)
on conflict (slug) do nothing;
