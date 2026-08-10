import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DecorForm } from "@/components/admin/DecorForm";
import { ImageManager } from "@/components/admin/ImageManager";
import type { Category, DecorPackage } from "@/lib/types";

export default async function EditDecorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: decor }, { data: categories }] = await Promise.all([
    supabase
      .from("decor_packages")
      .select("*, decor_images(*)")
      .eq("id", id)
      .maybeSingle(),
    supabase.from("categories").select("*").order("sort_order", { ascending: true }),
  ]);

  if (!decor) notFound();

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl text-white">Edit decor package</h1>

      <div className="mt-6">
        <DecorForm categories={(categories as Category[]) ?? []} decor={decor as DecorPackage} />
      </div>

      <div className="mt-10">
        <h2 className="text-lg text-white">Photos</h2>
        <div className="mt-3">
          <ImageManager decorId={decor.id} images={(decor as DecorPackage).decor_images ?? []} />
        </div>
      </div>
    </div>
  );
}
