"use client";

import { useRef, useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Category } from "@/lib/types";
import { removeCategoryImage, updateCategoryImage } from "@/app/admin/(dashboard)/categories/actions";

export function CategoryImageCard({ category }: { category: Category }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const supabase = createClient();
      const path = `categories/${category.id}-${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("decor-images")
        .upload(path, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("decor-images").getPublicUrl(path);

      await updateCategoryImage(category.id, publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleRemove() {
    startTransition(() => removeCategoryImage(category.id));
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
      <div className="aspect-video bg-neutral-800">
        {category.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={category.image_url} alt={category.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-neutral-500">
            No image
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="font-medium text-white">{category.name}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <label className="cursor-pointer rounded-full border border-neutral-700 px-3 py-1.5 text-xs text-neutral-300 transition hover:border-gold">
            {uploading ? "Uploading..." : category.image_url ? "Replace image" : "Upload image"}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploading}
              className="hidden"
            />
          </label>
          {category.image_url && (
            <button
              onClick={handleRemove}
              disabled={isPending}
              className="rounded-full border border-red-800 px-3 py-1.5 text-xs text-red-400 transition hover:bg-red-950 disabled:opacity-50"
            >
              Remove
            </button>
          )}
        </div>

        {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
      </div>
    </div>
  );
}
