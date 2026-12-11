"use client";

import { Star } from "lucide-react";

type Props = {
  averageRating: number;
  totalRatings: number;
  loading?: boolean;
  error?: string | null;
};

function formatRating(value: number) {
  return value.toFixed(1);
}

export default function CustomerProviderRatingSummary({
  averageRating,
  totalRatings,
  loading = false,
  error = null,
}: Props) {
  if (loading) {
    return (
      <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="h-4 w-28 animate-pulse rounded bg-white/10" />
        <div className="mt-3 h-5 w-40 animate-pulse rounded bg-white/5" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-2xl border border-red-400/10 bg-red-400/[0.04] p-4">
        <p className="text-sm text-slate-400">
          Provider ratings are currently unavailable.
        </p>
      </div>
    );
  }

  const normalizedRating = Math.min(5, Math.max(0, averageRating));

  const hasRatings = totalRatings > 0;

  return (
    <div className="mt-6 rounded-2xl border border-amber-400/10 bg-amber-400/[0.04] p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300">
            Provider rating
          </p>

          {hasRatings ? (
            <div className="mt-2 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => {
                  const filled = index + 1 <= normalizedRating;

                  return (
                    <Star
                      key={index}
                      className={`h-4 w-4 ${
                        filled
                          ? "fill-amber-300 text-amber-300"
                          : "text-white/15"
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-sm font-bold text-white">
                {formatRating(normalizedRating)}
              </span>
            </div>
          ) : (
            <p className="mt-2 text-sm text-slate-400">No ratings yet.</p>
          )}
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-white">{totalRatings}</p>

          <p className="text-[10px] uppercase tracking-wider text-slate-500">
            {totalRatings === 1 ? "review" : "reviews"}
          </p>
        </div>
      </div>
    </div>
  );
}
