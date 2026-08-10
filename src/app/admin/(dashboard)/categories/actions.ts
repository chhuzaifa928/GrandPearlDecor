"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateCategoryImage(categoryId: string, imageUrl: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("categories")
    .update({ image_url: imageUrl })
    .eq("id", categoryId);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/categories");
  revalidatePath("/");
  revalidatePath("/categories/[slug]", "page");
}

export async function removeCategoryImage(categoryId: string) {
  const supabase = await createClient();
  await supabase.from("categories").update({ image_url: null }).eq("id", categoryId);

  revalidatePath("/admin/categories");
  revalidatePath("/");
  revalidatePath("/categories/[slug]", "page");
}
