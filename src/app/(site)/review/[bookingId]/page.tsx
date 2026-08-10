import { createClient } from "@/lib/supabase/server";
import { ReviewForm } from "@/components/public/ReviewForm";

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  const supabase = await createClient();

  const { data: booking } = await supabase
    .from("public_completed_bookings")
    .select("id, decor_title, event_date")
    .eq("id", bookingId)
    .maybeSingle();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
        Share your experience
      </span>
      <h1 className="mt-2 font-display text-3xl text-neutral-900 sm:text-4xl">
        Leave a review
      </h1>

      {booking ? (
        <>
          <p className="mt-3 text-neutral-600">
            {booking.decor_title
              ? `Tell us about your ${booking.decor_title} experience.`
              : "Tell us about your event."}
          </p>
          <div className="mt-10">
            <ReviewForm bookingId={bookingId} />
          </div>
        </>
      ) : (
        <p className="mt-6 rounded-2xl border border-neutral-200 bg-pearl p-6 text-sm text-neutral-600">
          This review link isn&apos;t valid, or your event hasn&apos;t been marked complete yet.
          If you think this is a mistake, please contact us.
        </p>
      )}
    </div>
  );
}
