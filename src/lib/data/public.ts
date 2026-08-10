import { createClient } from "@/lib/supabase/server";
import type { Category, DecorPackage, Faq, Testimonial } from "@/lib/types";

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data;
}

export async function getDecorPackagesByCategory(
  categorySlug: string
): Promise<DecorPackage[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("decor_packages")
    .select("*, category:categories!inner(*), decor_images(*)")
    .eq("category.slug", categorySlug)
    .order("created_at", { ascending: false });
  return (data as DecorPackage[]) ?? [];
}

export async function getFeaturedDecorPackages(limit = 6): Promise<DecorPackage[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("decor_packages")
    .select("*, category:categories(*), decor_images(*)")
    .eq("status", "available")
    .order("created_at", { ascending: false })
    .limit(limit);
  return (data as DecorPackage[]) ?? [];
}

export async function getDecorPackageBySlug(slug: string): Promise<DecorPackage | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("decor_packages")
    .select("*, category:categories(*), decor_images(*)")
    .eq("slug", slug)
    .maybeSingle();
  return data as DecorPackage | null;
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_featured", true)
    .limit(6);
  return data ?? [];
}

export async function getFaqs(): Promise<Faq[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("faqs")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function getBookedDates(): Promise<string[]> {
  const supabase = await createClient();
  const { data } = await supabase.from("public_booked_dates").select("event_date");
  return (data ?? []).map((row) => row.event_date as string);
}

export async function getSiteContent(key: string): Promise<Record<string, unknown> | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("site_content")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  return (data?.value as Record<string, unknown>) ?? null;
}
