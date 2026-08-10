"use client";

import { useActionState, useState } from "react";
import { submitOpenReview, type OpenReviewFormState } from "@/app/(site)/leave-a-review/actions";
import { StarRatingInput } from "@/components/public/StarRatingInput";
import type { Category } from "@/lib/types";

const initialState: OpenReviewFormState = { status: "idle" };

export function OpenReviewForm({ categories }: { categories: Category[] }) {
  const [state, formAction, pending] = useActionState(submitOpenReview, initialState);
  const [rating, setRating] = useState(0);

  if (state.status === "success") {
    return (
      <div className="rounded-2xl border border-gold bg-pearl p-8 text-center">
        <p className="font-display text-xl text-neutral-900">Thank you!</p>
        <p className="mt-2 text-sm text-neutral-600">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="rating" value={rating} />

      <div>
        <label className="text-sm font-medium text-neutral-900">Your rating</label>
        <StarRatingInput value={rating} onChange={setRating} />
      </div>

      <div>
        <label className="text-sm font-medium text-neutral-900">Your name</label>
        <input
          name="client_name"
          required
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-neutral-900">Event type (optional)</label>
        <select
          name="event_category_id"
          defaultValue=""
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        >
          <option value="">Not sure / other</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm font-medium text-neutral-900">Your review</label>
        <textarea
          name="content"
          required
          rows={4}
          placeholder="How was your experience with our decor and service?"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      {state.status === "error" && <p className="text-sm text-red-600">{state.message}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gold-dark disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}
