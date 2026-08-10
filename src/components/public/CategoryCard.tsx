import Link from "next/link";
import type { Category } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-pearl to-neutral-100 p-5 transition hover:border-gold"
    >
      {category.image_url ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={category.image_url}
            alt={category.name}
            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        </>
      ) : null}

      <span
        className={`relative font-display text-lg group-hover:text-gold ${
          category.image_url ? "text-white" : "text-neutral-900 group-hover:text-gold-dark"
        }`}
      >
        {category.name}
      </span>
      <span
        className={`relative mt-1 text-xs uppercase tracking-wide ${
          category.image_url ? "text-white/80" : "text-neutral-500"
        }`}
      >
        View gallery
      </span>
    </Link>
  );
}
