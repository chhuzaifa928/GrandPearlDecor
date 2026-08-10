"use client";

import { useActionState } from "react";
import { useRef } from "react";
import type { Category } from "@/lib/types";
import { createTestimonial, type TestimonialFormState } from "@/app/admin/(dashboard)/testimonials/actions";

const initialState: TestimonialFormState = { status: "idle" };

export function TestimonialForm({ categories }: { categories: Category[] }) {
  const [state, formAction, pending] = useActionState(createTestimonial, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await formAction(formData);
        formRef.current?.reset();
      }}
      className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6"
    >
      <h2 className="text-lg text-white">Add testimonial</h2>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm text-neutral-300">Client name</label>
          <input
            name="client_name"
            required
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-neutral-300">Event category</label>
          <select
            name="event_category_id"
            defaultValue=""
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          >
            <option value="">None</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-neutral-300">Rating (1-5)</label>
          <input
            type="number"
            name="rating"
            required
            min="1"
            max="5"
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input type="checkbox" name="is_featured" id="is_featured" className="h-4 w-4" />
          <label htmlFor="is_featured" className="text-sm text-neutral-300">
            Feature on homepage
          </label>
        </div>
      </div>

      <div className="mt-4">
        <label className="text-sm text-neutral-300">Testimonial</label>
        <textarea
          name="content"
          required
          rows={3}
          className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
        />
      </div>

      {state.status === "error" && <p className="mt-3 text-sm text-red-400">{state.message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="mt-4 rounded-full bg-gold px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-gold-dark disabled:opacity-50"
      >
        {pending ? "Adding..." : "Add testimonial"}
      </button>
    </form>
  );
}
