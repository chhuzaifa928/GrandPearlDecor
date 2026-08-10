"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function saveSiteContent(key: string, value: Record<string, string>) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("site_content")
    .upsert({ key, value }, { onConflict: "key" });

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cms");
  revalidatePath("/");
}
