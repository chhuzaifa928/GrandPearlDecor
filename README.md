# Grand Pearl Decor

Client-facing event decor site + admin dashboard, built with Next.js (App Router), Tailwind CSS, and Supabase.

## Setup

1. **Install dependencies** (already done for you):
   ```bash
   npm install
   ```

2. **Run the database schema.** In your Supabase project's SQL Editor, run these two files in order:
   - `supabase/schema.sql` — tables (categories, decor_packages, bookings, testimonials, faqs, site_content), RLS policies, and the 9 seeded event categories.
   - `supabase/storage.sql` — creates the `decor-images` storage bucket used for photo uploads.

3. **Create your admin login.** In the Supabase dashboard: Authentication → Users → Add user (email + password). Then in the SQL Editor:
   ```sql
   insert into admin_users (id) values ('<the user id you just created>');
   ```
   Only users listed in `admin_users` can sign into `/admin` — creating an auth user alone is not enough.

4. **Env vars** are already set in `.env.local` (gitignored). `.env.local.example` shows the required keys.

5. **Run the dev server:**
   ```bash
   npm run dev
   ```
   - Public site: http://localhost:3000
   - Admin dashboard: http://localhost:3000/admin/login

## Structure

- `src/app/(site)` — public website (home, category galleries, decor detail, booking form)
- `src/app/admin/(auth)/login` — admin sign-in (outside the auth-protected layout)
- `src/app/admin/(dashboard)` — protected admin dashboard (overview, bookings, portfolio CRUD, site content/CMS)
- `src/lib/supabase` — browser/server Supabase clients + session-refresh middleware
- `src/lib/data` — data-fetching helpers (public reads vs admin reads)
- `supabase/` — SQL schema and storage bucket setup to run against your Supabase project

## Not yet implemented

- Automated email notifications on booking accept/reject (needs an email provider like Resend — no credentials were provided).
- Analytics/reports page beyond the basic booking counts on the admin overview.
- Date-picker *availability* checking on the booking form (currently just collects a requested date).
