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
