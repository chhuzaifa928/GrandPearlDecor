"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function linesToArray(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

export interface DecorFormState {
  status: "idle" | "error";
  message?: string;
}

export async function createDecorPackage(
  _prevState: DecorFormState,
  formData: FormData
): Promise<DecorFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const category_id = String(formData.get("category_id") ?? "");
  const description = String(formData.get("description") ?? "").trim();
  const base_price = formData.get("base_price");
  const status = String(formData.get("status") ?? "available");

  if (!title || !category_id) {
    return { status: "error", message: "Title and category are required." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("decor_packages")
    .insert({
      title,
      slug: slugify(title),
      category_id,
      description: description || null,
      inclusions: linesToArray(formData.get("inclusions")),
      customization_options: linesToArray(formData.get("customization_options")),
      base_price: base_price ? Number(base_price) : null,
      status,
    })
    .select("id")
    .single();

  if (error) {
    return { status: "error", message: error.message };
  }

  revalidatePath("/admin/portfolio");
  redirect(`/admin/portfolio/${data.id}`);
}

export async function updateDecorPackage(
  id: string,
  _prevState: DecorFormState,
  formData: FormData
): Promise<DecorFormState> {
  const title = String(formData.get("title") ?? "").trim();
  const category_id = String(formData.get("category_id") ?? "");
  const description = String(formData.get("description") ?? "").trim();
  const base_price = formData.get("base_price");
  const status = String(formData.get("status") ?? "available");

  if (!title || !category_id) {
    return { status: "error", message: "Title and category are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("decor_packages")
    .update({
      title,
      category_id,
      description: description || null,
      inclusions: linesToArray(formData.get("inclusions")),
      customization_options: linesToArray(formData.get("customization_options")),
      base_price: base_price ? Number(base_price) : null,
      status,
    })
    .eq("id", id);

  if (error) {
    return { status: "error", message: error.message };
  }

  revalidatePath("/admin/portfolio");
  revalidatePath(`/admin/portfolio/${id}`);
  return { status: "idle" };
}

export async function deleteDecorPackage(id: string) {
  const supabase = await createClient();
  await supabase.from("decor_packages").delete().eq("id", id);
  revalidatePath("/admin/portfolio");
}

export async function addDecorImage(decorId: string, url: string) {
  const supabase = await createClient();
  await supabase.from("decor_images").insert({ decor_package_id: decorId, url });
  revalidatePath(`/admin/portfolio/${decorId}`);
}

export async function deleteDecorImage(decorId: string, imageId: string) {
  const supabase = await createClient();
  await supabase.from("decor_images").delete().eq("id", imageId);
  revalidatePath(`/admin/portfolio/${decorId}`);
}
