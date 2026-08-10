import { OpenReviewForm } from "@/components/public/OpenReviewForm";
import { getCategories } from "@/lib/data/public";

export default async function LeaveAReviewPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
        Share your experience
      </span>
      <h1 className="mt-2 font-display text-3xl text-neutral-900 sm:text-4xl">
        Leave a review
      </h1>
      <p className="mt-3 text-neutral-600">
        Worked with us in person or through another channel? We&apos;d love to hear about it.
      </p>

      <div className="mt-10">
        <OpenReviewForm categories={categories} />
      </div>
    </div>
  );
}
