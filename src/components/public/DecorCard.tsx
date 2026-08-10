import Link from "next/link";
import type { DecorPackage } from "@/lib/types";

export function DecorCard({ decor }: { decor: DecorPackage }) {
  const cover =
    decor.decor_images?.find((img) => img.is_cover) ?? decor.decor_images?.[0];

  return (
    <Link
      href={`/decor/${decor.slug}`}
      className="group overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:-translate-y-0.5 hover:border-gold hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.url}
            alt={decor.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-neutral-400">
            No image yet
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base text-neutral-900">{decor.title}</h3>
          {decor.status === "out_of_stock" && (
            <span className="rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-medium uppercase text-white">
              Out of stock
            </span>
          )}
        </div>
        {decor.base_price != null && (
          <p className="mt-1 text-sm text-gold-dark">From PKR {decor.base_price.toLocaleString()}</p>
        )}
      </div>
    </Link>
  );
}
