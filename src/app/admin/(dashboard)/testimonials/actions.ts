"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export interface TestimonialFormState {
  status: "idle" | "error";
  message?: string;
}

export async function createTestimonial(
  _prevState: TestimonialFormState,
  formData: FormData
): Promise<TestimonialFormState> {
  const client_name = String(formData.get("client_name") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const rating = Number(formData.get("rating"));
  const event_category_id = String(formData.get("event_category_id") ?? "");
  const is_featured = formData.get("is_featured") === "on";

  if (!client_name || !content || !rating || rating < 1 || rating > 5) {
    return { status: "error", message: "Client name, testimonial content, and a rating (1-5) are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("testimonials").insert({
    client_name,
    content,
    rating,
    event_category_id: event_category_id || null,
    is_featured,
  });

  if (error) {
    return { status: "error", message: error.message };
  }

  revalidatePath("/admin/testimonials");
  revalidatePath("/");
  return { status: "idle" };
}

export async function toggleTestimonialFeatured(id: string, is_featured: boolean) {
  const supabase = await createClient();
  await supabase.from("testimonials").update({ is_featured }).eq("id", id);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}

export async function deleteTestimonial(id: string) {
  const supabase = await createClient();
  await supabase.from("testimonials").delete().eq("id", id);
  revalidatePath("/admin/testimonials");
  revalidatePath("/");
}
