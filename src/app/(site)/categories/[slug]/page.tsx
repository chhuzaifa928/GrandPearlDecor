import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/Breadcrumbs";
import { DecorCard } from "@/components/public/DecorCard";
import { getCategoryBySlug, getDecorPackagesByCategory } from "@/lib/data/public";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const decors = await getDecorPackagesByCategory(slug);

  return (
    <div>
      {category.image_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={category.image_url}
          alt={category.name}
          className="h-56 w-full object-cover sm:h-72"
        />
      )}

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Categories", href: "/#categories" },
            { label: category.name },
          ]}
        />
        <span className="mt-4 block text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
          Category
        </span>
        <h1 className="mt-2 font-display text-3xl text-neutral-900 sm:text-4xl">
          {category.name}
        </h1>
        {category.description && (
          <p className="mt-3 max-w-2xl text-neutral-600">{category.description}</p>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {decors.length > 0 ? (
            decors.map((decor) => <DecorCard key={decor.id} decor={decor} />)
          ) : (
            <p className="col-span-full text-sm text-neutral-500">
              No decor packages have been added to this category yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
