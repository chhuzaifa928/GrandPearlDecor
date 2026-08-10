import { createClient } from "@/lib/supabase/server";
import { getAllTestimonials } from "@/lib/data/admin";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { TestimonialsList } from "@/components/admin/TestimonialsList";
import type { Category } from "@/lib/types";

export default async function AdminTestimonialsPage() {
  const supabase = await createClient();
  const [testimonials, { data: categories }] = await Promise.all([
    getAllTestimonials(),
    supabase.from("categories").select("*").order("sort_order", { ascending: true }),
  ]);

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl text-white">Testimonials</h1>
      <p className="mt-1 text-sm text-neutral-400">
        Add client reviews and choose which ones appear on the homepage.
      </p>

      <div className="mt-6">
        <TestimonialForm categories={(categories as Category[]) ?? []} />
      </div>

      <div className="mt-8">
        <TestimonialsList testimonials={testimonials} />
      </div>
    </div>
  );
}
