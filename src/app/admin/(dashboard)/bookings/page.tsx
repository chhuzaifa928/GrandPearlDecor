import { getAllBookings } from "@/lib/data/admin";
import { BookingsTable } from "@/components/admin/BookingsTable";

export default async function AdminBookingsPage() {
  const bookings = await getAllBookings();

  return (
    <div>
      <h1 className="font-display text-2xl text-white">Bookings</h1>
      <p className="mt-1 text-sm text-neutral-400">
        Review incoming requests and update their status.
      </p>

      <div className="mt-6">
        <BookingsTable bookings={bookings} />
      </div>
    </div>
  );
}
