export function StarRatingDisplay({ rating }: { rating: number | null }) {
  if (!rating) return null;

  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? "text-gold" : "text-neutral-200"}>
          ★
        </span>
      ))}
    </div>
  );
}
