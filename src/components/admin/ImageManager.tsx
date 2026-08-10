"use client";

import { useRef, useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import type { DecorImage } from "@/lib/types";
import { addDecorImage, deleteDecorImage } from "@/app/admin/(dashboard)/portfolio/actions";

export function ImageManager({
  decorId,
  images,
}: {
  decorId: string;
  images: DecorImage[];
}) {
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
      const path = `${decorId}/${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("decor-images")
        .upload(path, file);

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("decor-images").getPublicUrl(path);

      await addDecorImage(decorId, publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function handleDelete(imageId: string) {
    startTransition(async () => {
      await deleteDecorImage(decorId, imageId);
    });
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((img) => (
          <div key={img.id} className="group relative overflow-hidden rounded-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt="" className="aspect-square w-full object-cover" />
            <button
              onClick={() => handleDelete(img.id)}
              disabled={isPending}
              className="absolute right-1 top-1 rounded-full bg-black/70 px-2 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100 disabled:opacity-50"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <label className="mt-4 inline-block cursor-pointer rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition hover:border-gold">
        {uploading ? "Uploading..." : "Upload photo"}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />
      </label>

      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}
