# Grand Pearl Decor

A full-stack event decor booking platform: a public website for browsing decor packages and requesting bookings, and an admin dashboard for managing content, bookings, and business insights end to end.

Built with **Next.js (App Router)**, **Tailwind CSS**, and **Supabase** (Postgres, Auth, Storage).

**Live site:** [grand-pearl-decor-nine.vercel.app](https://grand-pearl-decor-nine.vercel.app/)

---

## Features

### Public site

- Home page with editable hero copy, 9 event categories (Birthday, Barat, Walima, Engagement, Bridal Shower, Nikkah, Mehndi, Corporate Events, Family Events), and featured decor packages
- Category galleries and decor detail pages with photos, inclusions, customization options, and pricing
- Booking request form with **live date-availability checking** (already-confirmed dates are blocked) and an event time field
- Two review paths: a link tied to a completed booking, and an open form for clients who booked offline — both feed into a moderation queue
- WhatsApp click-to-chat button
- Mobile-responsive throughout (hamburger nav, adaptive layouts)

### Admin dashboard (`/admin`)

- Supabase Auth login, gated by an `admin_users` allowlist (a valid login alone isn't enough)
- **Bookings** — accept/reject/complete requests, filter by status, copy a client's review link, automatic email notifications on accept/reject (via [Resend](https://resend.com))
- **Categories** — upload/replace a cover photo per category
- **Portfolio** — full CRUD for decor packages, including photo uploads to Supabase Storage
- **Testimonials** — moderate and feature client reviews
- **Analytics** — bookings by status, popular categories, monthly trend, estimated revenue
- **Site Content** — edit homepage hero copy and contact details without a code change

---

## Tech stack

| Layer          | Choice                                      |
| --------------- | -------------------------------------------- |
| Framework       | Next.js 16 (App Router, Server Actions)      |
| Styling         | Tailwind CSS                                 |
| Database & Auth | Supabase (Postgres, Row Level Security, Auth) |
| File storage    | Supabase Storage                             |
| Email           | Resend                                       |
| Language        | TypeScript                                   |

---

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up the database

In your Supabase project's **SQL Editor**, run the following files in order:

1. `supabase/schema.sql` — all tables, RLS policies, and the 9 seeded event categories
2. `supabase/storage.sql` — creates the `decor-images` storage bucket
3. Everything in `supabase/migrations/`, in filename order (`002_...` through `005_...`)

> New to the project and starting from a brand-new Supabase project? `schema.sql` and `storage.sql` already include everything from the migrations — you can skip the migrations folder entirely for a fresh install.

### 3. Create your admin login

In the Supabase dashboard: **Authentication → Users → Add user** (email + password), then in the SQL Editor:

```sql
insert into admin_users (id)
select id from auth.users where email = 'you@example.com';
```

Only users listed in `admin_users` can access `/admin` — a valid Supabase Auth login alone isn't enough.

### 4. Configure environment variables

Copy the example file and fill in your keys:

```bash
cp .env.local.example .env.local
```

| Variable                        | Where to find it                                              |
| -------------------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`       | Supabase project → Settings → API                              |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`  | Supabase project → Settings → API                              |
| `RESEND_API_KEY`                 | [resend.com](https://resend.com) dashboard → API Keys (optional — booking emails are skipped if unset) |
| `RESEND_FROM_EMAIL`              | Optional. Defaults to Resend's sandbox sender until you verify your own domain |
| `NEXT_PUBLIC_SITE_URL`           | Optional. Your deployed URL, used in email links. Falls back to `VERCEL_URL` in production or `localhost:3000` in dev |

### 5. Run the dev server

```bash
npm run dev
```

- Public site: [http://localhost:3000](http://localhost:3000)
- Admin dashboard: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

---

## Deployment

Deployed on [Vercel](https://vercel.com) at [grand-pearl-decor-nine.vercel.app](https://grand-pearl-decor-nine.vercel.app/).

To deploy your own instance (e.g. a staging copy):

1. Import this repository at [vercel.com/new](https://vercel.com/new)
2. Add the environment variables from the table above in the project settings — including `NEXT_PUBLIC_SITE_URL` set to your deployment's URL, so email links point to the right place
3. Deploy — no additional build configuration needed

---

## Project structure

```
src/
  app/
    (site)/              Public website — home, categories, decor detail, booking, reviews
    admin/
      (auth)/login        Admin sign-in (outside the auth-protected layout)
      (dashboard)/        Protected admin dashboard — bookings, portfolio, categories,
                           testimonials, analytics, site content
  components/
    public/                Public-site UI components
    admin/                 Admin dashboard UI components
  lib/
    supabase/              Browser/server Supabase clients + session-refresh middleware
    data/                  Data-fetching helpers (public reads vs. admin reads)
    email.ts               Resend booking-status email helper
    types.ts                Shared TypeScript types
supabase/
  schema.sql               Full schema for a fresh install
  storage.sql               Storage bucket + policies
  migrations/               Incremental changes for an already-deployed database
```

---

## License

Proprietary — see [LICENSE](LICENSE). This is a commercial client project; the source is shared here for deployment and collaboration, not for reuse.
