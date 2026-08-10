import Link from "next/link";
import { CategoryCard } from "@/components/public/CategoryCard";
import { DecorCard } from "@/components/public/DecorCard";
import { StarRatingDisplay } from "@/components/public/StarRatingDisplay";
import {
  getCategories,
  getFeaturedDecorPackages,
  getFeaturedTestimonials,
  getSiteContent,
} from "@/lib/data/public";

const DEFAULT_HERO = {
  title: "Timeless decor for your most cherished celebrations.",
  subtitle:
    "From Nikkah to corporate galas, we design and build bespoke event decor across Pakistan — tailored to your story.",
};

const STEPS = [
  {
    number: "01",
    title: "Browse & choose",
    description: "Explore packages across 9 event categories and find the look that fits your vision.",
  },
  {
    number: "02",
    title: "Request a booking",
    description: "Send us your event date and details — no account or payment needed to inquire.",
  },
  {
    number: "03",
    title: "We bring it to life",
    description: "Once confirmed, our team handles setup so you can focus on the celebration.",
  },
];

export default async function HomePage() {
  const [categories, featuredDecors, testimonials, heroContent] = await Promise.all([
    getCategories(),
    getFeaturedDecorPackages(),
    getFeaturedTestimonials(),
    getSiteContent("hero"),
  ]);

  const hero = { ...DEFAULT_HERO, ...(heroContent as Record<string, string> | null) };

  return (
    <>
      <section className="bg-pearl">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 md:py-28">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
            Grand Pearl Decor
          </span>
          <h1 className="font-display text-4xl leading-tight text-neutral-900 sm:text-5xl md:text-6xl">
            {hero.title}
          </h1>
          <p className="max-w-xl text-neutral-600">{hero.subtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/booking"
              className="rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gold-dark"
            >
              Request a Booking
            </Link>
            <Link
              href="#categories"
              className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 transition hover:border-gold-dark"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.number}>
              <span className="font-display text-3xl text-gold">{step.number}</span>
              <h3 className="mt-2 font-display text-lg text-neutral-900">{step.title}</h3>
              <p className="mt-1 text-sm text-neutral-600">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-2xl text-neutral-900 sm:text-3xl">
          Explore by event
        </h2>
        <p className="mt-2 max-w-xl text-neutral-600">
          Nine curated categories, each with dedicated packages and portfolios.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.length > 0 ? (
            categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))
          ) : (
            <p className="col-span-full text-sm text-neutral-500">
              Categories will appear here once added from the admin dashboard.
            </p>
          )}
        </div>
      </section>

      {featuredDecors.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="font-display text-2xl text-neutral-900 sm:text-3xl">
            Featured decor packages
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDecors.map((decor) => (
              <DecorCard key={decor.id} decor={decor} />
            ))}
          </div>
        </section>
      )}

      <section id="testimonials" className="bg-pearl">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl text-neutral-900 sm:text-3xl">
              What our clients say
            </h2>
            <Link
              href="/leave-a-review"
              className="text-sm font-medium text-gold-dark transition hover:underline"
            >
              Leave a review &rarr;
            </Link>
          </div>

          {testimonials.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <StarRatingDisplay rating={t.rating} />
                  <p className="mt-3">&ldquo;{t.content}&rdquo;</p>
                  <footer className="mt-4 font-medium text-neutral-900">
                    &mdash; {t.client_name}
                  </footer>
                </blockquote>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-neutral-500">
              No reviews yet &mdash; be the first to share your experience.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
