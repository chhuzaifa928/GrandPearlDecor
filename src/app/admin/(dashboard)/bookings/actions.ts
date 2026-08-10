"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { sendBookingStatusEmail } from "@/lib/email";
import { getSiteUrl } from "@/lib/site-url";
import type { BookingStatus } from "@/lib/types";

function extractDecorTitle(decorPackage: unknown): string | undefined {
  const value = Array.isArray(decorPackage) ? decorPackage[0] : decorPackage;
  return (value as { title?: string } | null)?.title;
}

export async function updateBookingStatus(bookingId: string, status: BookingStatus) {
  const supabase = await createClient();
  const { data: booking, error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", bookingId)
    .select("client_name, client_email, event_date, decor_package:decor_packages(title)")
    .single();

  if (error) throw new Error(error.message);

  if (status === "approved" || status === "rejected") {
    await sendBookingStatusEmail(status, {
      client_name: booking.client_name,
      client_email: booking.client_email,
      event_date: booking.event_date,
      decor_title: extractDecorTitle(booking.decor_package),
      bookingId,
      siteUrl: getSiteUrl(),
    });
  }

  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}
