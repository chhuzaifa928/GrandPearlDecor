"use server";

import { createClient } from "@/lib/supabase/server";

export interface ReviewFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function submitReview(
  bookingId: string,
  _prevState: ReviewFormState,
  formData: FormData
): Promise<ReviewFormState> {
  const client_name = String(formData.get("client_name") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const rating = Number(formData.get("rating"));

  if (!client_name || !content || !rating || rating < 1 || rating > 5) {
    return { status: "error", message: "Please add your name, a rating, and a short review." };
  }

  const supabase = await createClient();

  const { data: booking } = await supabase
    .from("public_completed_bookings")
    .select("id, category_id")
    .eq("id", bookingId)
    .maybeSingle();

  if (!booking) {
    return {
      status: "error",
      message: "This review link isn't valid, or your event hasn't been marked complete yet.",
    };
  }

  const { error } = await supabase.from("testimonials").insert({
    client_name,
    content,
    rating,
    booking_id: bookingId,
    event_category_id: booking.category_id,
  });

  if (error) {
    const message = error.code === "23505"
      ? "A review has already been submitted for this booking."
      : "Something went wrong. Please try again.";
    return { status: "error", message };
  }

  return { status: "success", message: "Thank you for your review!" };
}
