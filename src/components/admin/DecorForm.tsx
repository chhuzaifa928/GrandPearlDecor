"use client";

import { useActionState } from "react";
import type { Category, DecorPackage } from "@/lib/types";
import {
  createDecorPackage,
  updateDecorPackage,
  type DecorFormState,
} from "@/app/admin/(dashboard)/portfolio/actions";

const initialState: DecorFormState = { status: "idle" };

export function DecorForm({
  categories,
  decor,
}: {
  categories: Category[];
  decor?: DecorPackage;
}) {
  const action = decor
    ? updateDecorPackage.bind(null, decor.id)
    : createDecorPackage;
  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="text-sm text-neutral-300">Title</label>
          <input
            name="title"
            required
            defaultValue={decor?.title}
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-neutral-300">Category</label>
          <select
            name="category_id"
            required
            defaultValue={decor?.category_id}
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm text-neutral-300">Base price (PKR)</label>
          <input
            type="number"
            name="base_price"
            min="0"
            step="1"
            defaultValue={decor?.base_price ?? ""}
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          />
        </div>
        <div>
          <label className="text-sm text-neutral-300">Status</label>
          <select
            name="status"
            defaultValue={decor?.status ?? "available"}
            className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
          >
            <option value="available">Available</option>
            <option value="out_of_stock">Out of stock</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm text-neutral-300">Description</label>
        <textarea
          name="description"
          rows={3}
          defaultValue={decor?.description ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-neutral-300">Inclusions (one per line)</label>
        <textarea
          name="inclusions"
          rows={4}
          defaultValue={decor?.inclusions?.join("\n") ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label className="text-sm text-neutral-300">Customization options (one per line)</label>
        <textarea
          name="customization_options"
          rows={4}
          defaultValue={decor?.customization_options?.join("\n") ?? ""}
          className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
        />
      </div>

      {state.status === "error" && (
        <p className="text-sm text-red-400">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-gold px-6 py-2.5 text-sm font-medium text-neutral-950 transition hover:bg-gold-dark disabled:opacity-50"
      >
        {pending ? "Saving..." : decor ? "Save changes" : "Create package"}
      </button>
    </form>
  );
}
