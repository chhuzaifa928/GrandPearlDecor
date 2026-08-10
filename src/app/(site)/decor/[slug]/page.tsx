import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { getDecorPackageBySlug } from "@/lib/data/public";

export default async function DecorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decor = await getDecorPackageBySlug(slug);
  if (!decor) notFound();

  const images = decor.decor_images ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          ...(decor.category
            ? [{ label: decor.category.name, href: `/categories/${decor.category.slug}` }]
            : []),
          { label: decor.title },
        ]}
      />
      {decor.category && (
        <Link
          href={`/categories/${decor.category.slug}`}
          className="mt-4 block text-xs font-medium uppercase tracking-[0.2em] text-gold-dark"
        >
          {decor.category.name}
        </Link>
      )}
      <h1 className="mt-2 font-display text-3xl text-neutral-900 sm:text-4xl">
        {decor.title}
      </h1>

      {images.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((img) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={img.id}
              src={img.url}
              alt={decor.title}
              className="aspect-square rounded-xl object-cover"
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex aspect-video items-center justify-center rounded-2xl bg-neutral-100 text-sm text-neutral-400">
          No photos yet
        </div>
      )}

      <div className="mt-10 grid gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          {decor.description && (
            <p className="text-neutral-700">{decor.description}</p>
          )}

          {decor.inclusions.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-xl text-neutral-900">Inclusions</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {decor.inclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {decor.customization_options.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-xl text-neutral-900">Customization options</h2>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                {decor.customization_options.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <aside className="h-fit rounded-2xl border border-neutral-200 bg-pearl p-6">
          {decor.base_price != null && (
            <p className="font-display text-2xl text-neutral-900">
              PKR {decor.base_price.toLocaleString()}
            </p>
          )}
          <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">
            {decor.status === "available" ? "Available for booking" : "Currently out of stock"}
          </p>
          <Link
            href={`/booking?decor=${decor.slug}`}
            className="mt-5 block rounded-full bg-neutral-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-gold-dark"
          >
            Request this package
          </Link>
        </aside>
      </div>
    </div>
  );
}
