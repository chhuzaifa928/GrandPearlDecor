"use server";

import { createClient } from "@/lib/supabase/server";

export interface BookingFormState {
  status: "idle" | "success" | "error";
  message?: string;
  bookingId?: string;
}

export async function submitBooking(
  _prevState: BookingFormState,
  formData: FormData
): Promise<BookingFormState> {
  const client_name = String(formData.get("client_name") ?? "").trim();
  const client_email = String(formData.get("client_email") ?? "").trim();
  const client_phone = String(formData.get("client_phone") ?? "").trim();
  const event_date = String(formData.get("event_date") ?? "").trim();
  const event_time = String(formData.get("event_time") ?? "").trim();
  const event_details = String(formData.get("event_details") ?? "").trim();
  const decor_slug = String(formData.get("decor_slug") ?? "").trim();

  if (!client_name || !client_email || !event_date) {
    return { status: "error", message: "Please fill in your name, email, and event date." };
  }

  const supabase = await createClient();

  const { data: existingBooking } = await supabase
    .from("public_booked_dates")
    .select("event_date")
    .eq("event_date", event_date)
    .maybeSingle();

  if (existingBooking) {
    return {
      status: "error",
      message: "That date is already booked. Please choose a different date.",
    };
  }

  let decor_package_id: string | null = null;
  if (decor_slug) {
    const { data: decor } = await supabase
      .from("decor_packages")
      .select("id")
      .eq("slug", decor_slug)
      .maybeSingle();
    decor_package_id = decor?.id ?? null;
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      client_name,
      client_email,
      client_phone: client_phone || null,
      event_date,
      event_time: event_time || null,
      event_details: event_details || null,
      decor_package_id,
    })
    .select("id")
    .single();

  if (error) {
    return { status: "error", message: "Something went wrong. Please try again." };
  }

  return {
    status: "success",
    message: "Your booking request has been received. We'll be in touch soon!",
    bookingId: data.id,
  };
}
