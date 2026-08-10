import Link from "next/link";
import { getDashboardStats } from "@/lib/data/admin";

export default async function AdminOverviewPage() {
  const stats = await getDashboardStats();

  const cards = [
    { label: "Total bookings", value: stats.totalBookings },
    { label: "Pending review", value: stats.pendingBookings },
    { label: "Decor packages", value: stats.totalDecors },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl text-white">Overview</h1>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
            <p className="text-sm text-neutral-400">{card.label}</p>
            <p className="mt-2 font-display text-3xl text-gold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg text-white">Recent bookings</h2>
          <Link href="/admin/bookings" className="text-sm text-gold hover:underline">
            View all
          </Link>
        </div>

        <div className="mt-4 divide-y divide-neutral-800">
          {stats.recentBookings.length > 0 ? (
            stats.recentBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="text-white">{b.client_name}</p>
                  <p className="text-neutral-500">{b.event_date}</p>
                </div>
                <span className="rounded-full border border-neutral-700 px-3 py-1 text-xs capitalize text-neutral-300">
                  {b.status}
                </span>
              </div>
            ))
          ) : (
            <p className="py-4 text-sm text-neutral-500">No bookings yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
