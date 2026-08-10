"use client";

import { useTransition } from "react";
import type { Testimonial } from "@/lib/types";
import { deleteTestimonial, toggleTestimonialFeatured } from "@/app/admin/(dashboard)/testimonials/actions";

export function TestimonialsList({ testimonials }: { testimonials: Testimonial[] }) {
  const [isPending, startTransition] = useTransition();

  function handleToggle(id: string, current: boolean) {
    startTransition(() => toggleTestimonialFeatured(id, !current));
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    startTransition(() => deleteTestimonial(id));
  }

  if (testimonials.length === 0) {
    return <p className="text-sm text-neutral-500">No testimonials yet.</p>;
  }

  return (
    <div className="space-y-3">
      {testimonials.map((t) => (
        <div key={t.id} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-medium text-white">{t.client_name}</p>
              {t.rating && <p className="text-xs text-gold">{"★".repeat(t.rating)}</p>}
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${
                t.is_featured ? "bg-green-900 text-green-300" : "bg-neutral-800 text-neutral-400"
              }`}
            >
              {t.is_featured ? "Featured" : "Hidden"}
            </span>
          </div>
          <p className="mt-2 text-sm text-neutral-400">{t.content}</p>
          <div className="mt-3 flex gap-2">
            <button
              onClick={() => handleToggle(t.id, t.is_featured)}
              disabled={isPending}
              className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300 transition hover:border-gold disabled:opacity-50"
            >
              {t.is_featured ? "Unfeature" : "Feature on homepage"}
            </button>
            <button
              onClick={() => handleDelete(t.id)}
              disabled={isPending}
              className="rounded-full border border-red-800 px-3 py-1 text-xs text-red-400 transition hover:bg-red-950 disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
