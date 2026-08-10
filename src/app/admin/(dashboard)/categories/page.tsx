import { getCategories } from "@/lib/data/public";
import { CategoryImageCard } from "@/components/admin/CategoryImageCard";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div>
      <h1 className="font-display text-2xl text-white">Categories</h1>
      <p className="mt-1 text-sm text-neutral-400">
        Set a cover image for each event category shown on the homepage.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryImageCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
}
