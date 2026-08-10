"use client";

import { useState, useTransition } from "react";
import { saveSiteContent } from "@/app/admin/(dashboard)/cms/actions";

interface Field {
  name: string;
  label: string;
  multiline?: boolean;
}

export function SiteContentForm({
  contentKey,
  title,
  fields,
  initialValue,
}: {
  contentKey: string;
  title: string;
  fields: Field[];
  initialValue: Record<string, string>;
}) {
  const [values, setValues] = useState<Record<string, string>>(initialValue);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaved(false);
    startTransition(async () => {
      await saveSiteContent(contentKey, values);
      setSaved(true);
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6"
    >
      <h2 className="text-lg text-white">{title}</h2>

      <div className="mt-4 space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="text-sm text-neutral-300">{field.label}</label>
            {field.multiline ? (
              <textarea
                rows={3}
                value={values[field.name] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
              />
            ) : (
              <input
                value={values[field.name] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-white focus:border-gold focus:outline-none"
              />
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-gold-dark disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Save"}
        </button>
        {saved && <span className="text-sm text-green-400">Saved</span>}
      </div>
    </form>
  );
}
