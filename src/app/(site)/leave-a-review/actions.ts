"use server";

import { createClient } from "@/lib/supabase/server";

export interface OpenReviewFormState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function submitOpenReview(
  _prevState: OpenReviewFormState,
  formData: FormData
): Promise<OpenReviewFormState> {
  const client_name = String(formData.get("client_name") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const rating = Number(formData.get("rating"));
  const event_category_id = String(formData.get("event_category_id") ?? "");

  if (!client_name || !content || !rating || rating < 1 || rating > 5) {
    return { status: "error", message: "Please add your name, a rating, and a short review." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").insert({
    client_name,
    content,
    rating,
    event_category_id: event_category_id || null,
    booking_id: null,
  });

  if (error) {
    return { status: "error", message: "Something went wrong. Please try again." };
  }

  return { status: "success", message: "Thank you for sharing your experience!" };
}
