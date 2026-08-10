import { BookingForm } from "@/components/public/BookingForm";
import { getBookedDates } from "@/lib/data/public";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ decor?: string }>;
}) {
  const { decor } = await searchParams;
  const bookedDates = await getBookedDates();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
        Booking Request
      </span>
      <h1 className="mt-2 font-display text-3xl text-neutral-900 sm:text-4xl">
        Let&apos;s plan your event
      </h1>
      <p className="mt-3 text-neutral-600">
        Share a few details and our team will confirm availability and follow up
        with a tailored quote.
      </p>

      <div className="mt-10">
        <BookingForm decorSlug={decor} bookedDates={bookedDates} />
      </div>
    </div>
  );
}
