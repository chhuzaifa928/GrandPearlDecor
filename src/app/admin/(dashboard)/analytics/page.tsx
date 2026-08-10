import { getAnalyticsData } from "@/lib/data/admin";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500",
  approved: "bg-green-500",
  rejected: "bg-red-500",
  completed: "bg-blue-500",
};

export default async function AdminAnalyticsPage() {
  const data = await getAnalyticsData();

  const maxCategoryCount = Math.max(1, ...data.categoryBreakdown.map((c) => c.count));
  const maxMonthCount = Math.max(1, ...data.monthlyTrend.map((m) => m.count));

  return (
    <div>
      <h1 className="font-display text-2xl text-white">Analytics</h1>
      <p className="mt-1 text-sm text-neutral-400">
        A snapshot of inquiries, popular categories, and booking trends.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-sm text-neutral-400">Total inquiries</p>
          <p className="mt-2 font-display text-3xl text-gold">{data.totalBookings}</p>
        </div>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-sm text-neutral-400">Estimated revenue (approved + completed)</p>
          <p className="mt-2 font-display text-3xl text-gold">
            PKR {data.estimatedRevenue.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
          <h2 className="text-lg text-white">Bookings by status</h2>
          <div className="mt-4 space-y-3">
            {data.statusBreakdown.map((s) => {
              const pct = data.totalBookings > 0 ? (s.count / data.totalBookings) * 100 : 0;
              return (
                <div key={s.status}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="capitalize text-neutral-300">{s.status}</span>
                    <span className="text-neutral-400">{s.count}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-neutral-800">
                    <div
                      className={`h-full rounded-full ${STATUS_COLORS[s.status] ?? "bg-gold"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
            {data.totalBookings === 0 && (
              <p className="text-sm text-neutral-500">No bookings yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
          <h2 className="text-lg text-white">Popular categories</h2>
          <div className="mt-4 space-y-3">
            {data.categoryBreakdown.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-300">{c.name}</span>
                  <span className="text-neutral-400">{c.count}</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-neutral-800">
                  <div
                    className="h-full rounded-full bg-gold"
                    style={{ width: `${(c.count / maxCategoryCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            {data.categoryBreakdown.length === 0 && (
              <p className="text-sm text-neutral-500">No bookings yet.</p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <h2 className="text-lg text-white">Monthly booking trend</h2>
        {data.monthlyTrend.length > 0 ? (
          <div className="mt-6 flex items-end gap-4" style={{ height: 160 }}>
            {data.monthlyTrend.map((m) => (
              <div key={m.key} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs text-neutral-400">{m.count}</span>
                <div
                  className="w-full rounded-t-md bg-gold"
                  style={{ height: `${Math.max(4, (m.count / maxMonthCount) * 120)}px` }}
                />
                <span className="text-xs text-neutral-500">{m.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm text-neutral-500">No bookings yet.</p>
        )}
      </div>
    </div>
  );
}
