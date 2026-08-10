import Link from "next/link";
import { getAllDecorPackages } from "@/lib/data/admin";
import { DeleteDecorButton } from "@/components/admin/DeleteDecorButton";

export default async function AdminPortfolioPage() {
  const decors = await getAllDecorPackages();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-white">Portfolio</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Manage decor packages, pricing, and photos.
          </p>
        </div>
        <Link
          href="/admin/portfolio/new"
          className="rounded-full bg-gold px-5 py-2 text-sm font-medium text-neutral-950 hover:bg-gold-dark"
        >
          + New package
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {decors.length === 0 && (
          <p className="text-sm text-neutral-500">No decor packages yet.</p>
        )}

        {decors.map((decor) => {
          const cover = decor.decor_images?.find((i) => i.is_cover) ?? decor.decor_images?.[0];
          return (
            <div key={decor.id} className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
              <div className="aspect-video bg-neutral-800">
                {cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={cover.url} alt={decor.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-neutral-500">
                    No image
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-white">{decor.title}</p>
                    <p className="text-xs text-neutral-500">{decor.category?.name}</p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] uppercase ${
                      decor.status === "available"
                        ? "bg-green-900 text-green-300"
                        : "bg-neutral-800 text-neutral-400"
                    }`}
                  >
                    {decor.status === "available" ? "Available" : "Out of stock"}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <Link href={`/admin/portfolio/${decor.id}`} className="text-sm text-gold hover:underline">
                    Edit
                  </Link>
                  <DeleteDecorButton id={decor.id} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
