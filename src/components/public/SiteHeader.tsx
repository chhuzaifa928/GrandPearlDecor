"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#categories", label: "Categories" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/booking", label: "Book Now" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.jpg" alt="Grand Pearl Decor" className="h-10 w-10 rounded-full object-cover" />
          <span className="font-display text-xl tracking-wide text-neutral-900">
            Grand Pearl <span className="text-gold-dark">Decor</span>
          </span>
        </Link>

        <nav className="hidden gap-8 text-sm font-medium text-neutral-700 md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-gold-dark">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/booking"
            className="hidden rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-gold-dark sm:inline-block"
          >
            Request Booking
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-900 transition hover:bg-neutral-100 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 sm:px-6 md:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-neutral-700">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 transition hover:bg-pearl hover:text-gold-dark"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-neutral-900 px-5 py-2.5 text-center text-white transition hover:bg-gold-dark sm:hidden"
            >
              Request Booking
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
