import { createClient } from "@/lib/supabase/server";
import type { Booking, DecorPackage, Testimonial } from "@/lib/types";

export async function getAllBookings(): Promise<Booking[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("bookings")
    .select("*, decor_package:decor_packages(id, title, slug)")
    .order("created_at", { ascending: false });
  return (data as Booking[]) ?? [];
}

export async function getAllDecorPackages(): Promise<DecorPackage[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("decor_packages")
    .select("*, category:categories(*), decor_images(*)")
    .order("created_at", { ascending: false });
  return (data as DecorPackage[]) ?? [];
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .order("id", { ascending: false });
  return (data as Testimonial[]) ?? [];
}

interface AnalyticsBookingRow {
  status: string;
  created_at: string;
  decor_package: {
    base_price: number | null;
    category: { name: string } | null;
  } | null;
}

export interface AnalyticsData {
  totalBookings: number;
  statusBreakdown: { status: string; count: number }[];
  categoryBreakdown: { name: string; count: number }[];
  monthlyTrend: { key: string; label: string; count: number }[];
  estimatedRevenue: number;
}

export async function getAnalyticsData(): Promise<AnalyticsData> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("bookings")
    .select("status, created_at, decor_package:decor_packages(base_price, category:categories(name))");

  const bookings = (data as unknown as AnalyticsBookingRow[]) ?? [];

  const statusCounts: Record<string, number> = { pending: 0, approved: 0, rejected: 0, completed: 0 };
  const categoryCounts: Record<string, number> = {};
  const monthCounts: Record<string, number> = {};
  let estimatedRevenue = 0;

  for (const booking of bookings) {
    statusCounts[booking.status] = (statusCounts[booking.status] ?? 0) + 1;

    const categoryName = booking.decor_package?.category?.name ?? "Unspecified";
    categoryCounts[categoryName] = (categoryCounts[categoryName] ?? 0) + 1;

    const date = new Date(booking.created_at);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    monthCounts[monthKey] = (monthCounts[monthKey] ?? 0) + 1;

    if (
      (booking.status === "approved" || booking.status === "completed") &&
      booking.decor_package?.base_price
    ) {
      estimatedRevenue += booking.decor_package.base_price;
    }
  }

  const monthlyTrend = Object.entries(monthCounts)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([key, count]) => {
      const [year, month] = key.split("-").map(Number);
      const label = new Date(year, month - 1).toLocaleDateString("en-US", {
        month: "short",
        year: "2-digit",
      });
      return { key, label, count };
    });

  return {
    totalBookings: bookings.length,
    statusBreakdown: Object.entries(statusCounts).map(([status, count]) => ({ status, count })),
    categoryBreakdown: Object.entries(categoryCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count),
    monthlyTrend,
    estimatedRevenue,
  };
}

export async function getDashboardStats() {
  const supabase = await createClient();

  const [{ count: totalBookings }, { count: pendingBookings }, { count: totalDecors }, { data: recentBookings }] =
    await Promise.all([
      supabase.from("bookings").select("*", { count: "exact", head: true }),
      supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "pending"),
      supabase.from("decor_packages").select("*", { count: "exact", head: true }),
      supabase
        .from("bookings")
        .select("id, client_name, event_date, status, created_at")
        .order("created_at", { ascending: false })
        .limit(5),
    ]);

  return {
    totalBookings: totalBookings ?? 0,
    pendingBookings: pendingBookings ?? 0,
    totalDecors: totalDecors ?? 0,
    recentBookings: recentBookings ?? [],
  };
}
