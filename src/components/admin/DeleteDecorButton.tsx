"use client";

import { useTransition } from "react";
import { deleteDecorPackage } from "@/app/admin/(dashboard)/portfolio/actions";

export function DeleteDecorButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Delete this decor package? This cannot be undone.")) return;
    startTransition(() => deleteDecorPackage(id));
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="rounded-full border border-red-800 px-3 py-1 text-xs text-red-400 transition hover:bg-red-950 disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}
