"use client";

import { useMemo, useState, useTransition } from "react";
import type { Booking, BookingStatus } from "@/lib/types";
import { updateBookingStatus } from "@/app/admin/(dashboard)/bookings/actions";

const FILTERS: { label: string; value: BookingStatus | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
  { label: "Completed", value: "completed" },
];

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "border-yellow-600 text-yellow-400",
  approved: "border-green-600 text-green-400",
  rejected: "border-red-600 text-red-400",
  completed: "border-blue-600 text-blue-400",
};

export function BookingsTable({ bookings }: { bookings: Booking[] }) {
  const [filter, setFilter] = useState<BookingStatus | "all">("all");
  const [isPending, startTransition] = useTransition();
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? bookings : bookings.filter((b) => b.status === filter)),
    [bookings, filter]
  );

  function handleUpdate(id: string, status: BookingStatus) {
    setPendingId(id);
    startTransition(async () => {
      await updateBookingStatus(id, status);
      setPendingId(null);
    });
  }

  function handleCopyReviewLink(id: string) {
    const link = `${window.location.origin}/review/${id}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 2000);
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`rounded-full px-4 py-1.5 text-sm transition ${
              filter === f.value
                ? "bg-gold text-neutral-950"
                : "border border-neutral-700 text-neutral-300 hover:border-gold"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {filtered.length === 0 && (
          <p className="text-sm text-neutral-500">No bookings in this view.</p>
        )}

        {filtered.map((booking) => (
          <div
            key={booking.id}
            className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium text-white">{booking.client_name}</p>
                <p className="text-sm text-neutral-400">{booking.client_email}</p>
                {booking.client_phone && (
                  <p className="text-sm text-neutral-400">{booking.client_phone}</p>
                )}
              </div>
              <span
                className={`rounded-full border px-3 py-1 text-xs capitalize ${STATUS_STYLES[booking.status]}`}
              >
                {booking.status}
              </span>
            </div>

            <div className="mt-3 grid gap-1 text-sm text-neutral-300 sm:grid-cols-2">
              <p>
                <span className="text-neutral-500">Event date:</span> {booking.event_date}
                {booking.event_time && ` at ${booking.event_time}`}
              </p>
              {booking.decor_package && (
                <p>
                  <span className="text-neutral-500">Package:</span> {booking.decor_package.title}
                </p>
              )}
            </div>

            {booking.event_details && (
              <p className="mt-3 text-sm text-neutral-400">{booking.event_details}</p>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {booking.status !== "approved" && (
                <button
                  disabled={isPending && pendingId === booking.id}
                  onClick={() => handleUpdate(booking.id, "approved")}
                  className="rounded-full bg-green-700 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-green-600 disabled:opacity-50"
                >
                  Accept
                </button>
              )}
              {booking.status !== "rejected" && (
                <button
                  disabled={isPending && pendingId === booking.id}
                  onClick={() => handleUpdate(booking.id, "rejected")}
                  className="rounded-full bg-red-700 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-red-600 disabled:opacity-50"
                >
                  Reject
                </button>
              )}
              {booking.status === "approved" && (
                <button
                  disabled={isPending && pendingId === booking.id}
                  onClick={() => handleUpdate(booking.id, "completed")}
                  className="rounded-full bg-blue-700 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-blue-600 disabled:opacity-50"
                >
                  Mark completed
                </button>
              )}
              {booking.status === "completed" && (
                <button
                  onClick={() => handleCopyReviewLink(booking.id)}
                  className="rounded-full border border-neutral-700 px-4 py-1.5 text-xs text-neutral-300 transition hover:border-gold"
                >
                  {copiedId === booking.id ? "Link copied!" : "Copy review link"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
