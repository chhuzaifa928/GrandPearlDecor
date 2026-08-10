"use client";

import { useState } from "react";

export function StarRatingInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (rating: number) => void;
}) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="mt-1 flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          className="text-2xl leading-none"
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          <span className={star <= (hoverRating || value) ? "text-gold" : "text-neutral-300"}>
            ★
          </span>
        </button>
      ))}
    </div>
  );
}
