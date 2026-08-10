"use client";

import { useActionState } from "react";
import { submitBooking, type BookingFormState } from "@/app/(site)/booking/actions";

const initialState: BookingFormState = { status: "idle" };

export function BookingForm({ decorSlug }: { decorSlug?: string }) {
  const [state, formAction, pending] = useActionState(submitBooking, initialState);

  if (state.status === "success") {
    const reviewLink =
      typeof window !== "undefined" && state.bookingId
        ? `${window.location.origin}/review/${state.bookingId}`
        : null;

    return (
      <div className="rounded-2xl border border-gold bg-pearl p-8 text-center">
        <p className="font-display text-xl text-neutral-900">Thank you!</p>
        <p className="mt-2 text-sm text-neutral-600">{state.message}</p>
        {reviewLink && (
          <div className="mt-6 rounded-xl border border-neutral-200 bg-white p-4 text-left">
            <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
              Save this link
            </p>
            <p className="mt-1 text-sm text-neutral-600">
              Once your event is complete, come back to this link to leave us a review.
            </p>
            <p className="mt-2 break-all rounded-lg bg-neutral-100 px-3 py-2 text-xs text-neutral-700">
              {reviewLink}
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="decor_slug" value={decorSlug ?? ""} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-neutral-900">Full name</label>
          <input
            name="client_name"
            required
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-neutral-900">Email</label>
          <input
            type="email"
            name="client_email"
            required
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-neutral-900">Phone</label>
          <input
            name="client_phone"
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-neutral-900">Event date</label>
          <input
            type="date"
            name="event_date"
            required
            className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-neutral-900">Event details</label>
        <textarea
          name="event_details"
          rows={4}
          placeholder="Tell us about your event, guest count, venue, preferred colors..."
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none"
        />
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-600">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gold-dark disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Submit Booking Request"}
      </button>
    </form>
  );
}
