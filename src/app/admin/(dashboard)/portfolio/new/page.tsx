import { createClient } from "@/lib/supabase/server";
import { DecorForm } from "@/components/admin/DecorForm";
import type { Category } from "@/lib/types";

export default async function NewDecorPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl text-white">New decor package</h1>
      <div className="mt-6">
        <DecorForm categories={(categories as Category[]) ?? []} />
      </div>
    </div>
  );
}
