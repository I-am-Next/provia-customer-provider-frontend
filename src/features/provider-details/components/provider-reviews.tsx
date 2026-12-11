import { Star } from "lucide-react";

import type { PublicProviderReview } from "@/api/types/rating";

type Props = {
  reviews: PublicProviderReview[];
  averageRating: number;
  totalRatings: number;
  isLoading?: boolean;
};

export default function ProviderReviews({
  reviews,
  averageRating,
  totalRatings,
  isLoading = false,
}: Props) {
  if (isLoading) {
    return (
      <div className="space-y-3 px-5 py-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-2xl bg-white/10"
          />
        ))}
      </div>
    );
  }

  return (
    <section className="px-5 py-6">
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center gap-2">
          <Star size={21} className="fill-amber-400 text-amber-400" />
          <span className="text-2xl font-bold text-white">
            {averageRating.toFixed(1)}
          </span>
        </div>

        <p className="mt-1 text-sm text-slate-400">
          Based on {totalRatings} {totalRatings === 1 ? "review" : "reviews"}
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="flex items-center gap-3 py-8 text-slate-300">
          <Star size={24} className="text-slate-500" />
          <p className="text-sm">
            No reviews yet. Be the first to review this provider.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-white">
                  {review.reviewerRole === "CUSTOMER" ? "Customer" : "Provider"}
                </p>

                <div className="flex items-center gap-1 text-amber-400">
                  <Star size={14} fill="currentColor" />
                  <span className="text-sm font-bold">{review.score}</span>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                {review.comment?.trim() || "No written comment."}
              </p>

              <p className="mt-3 text-xs text-slate-500">
                {new Date(review.createdAt).toLocaleDateString("en-NG", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
