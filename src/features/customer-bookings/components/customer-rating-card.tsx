"use client";

import { useEffect, useState } from "react";
import { Pencil, Star, Trash2 } from "lucide-react";

import type { Rating } from "@/api/types/rating";

type Props = {
  rating: Rating | null;
  loading?: boolean;
  actionLoading?: boolean;
  error?: string | null;
  onCreate: (score: number, comment: string) => Promise<unknown>;
  onUpdate: (score: number, comment: string) => Promise<unknown>;
  onDelete: () => Promise<unknown>;
};

export default function CustomerRatingCard({
  rating,
  loading = false,
  actionLoading = false,
  error = null,
  onCreate,
  onUpdate,
  onDelete,
}: Props) {
  const [editing, setEditing] = useState(false);
  const [score, setScore] = useState(rating?.score ?? 0);
  const [comment, setComment] = useState(rating?.comment ?? "");
  const [localError, setLocalError] = useState<string | null>(null);

  const hasRating = rating !== null;
  const busy = loading || actionLoading;

  useEffect(() => {
    setScore(rating?.score ?? 0);
    setComment(rating?.comment ?? "");
    setEditing(false);
    setLocalError(null);
  }, [rating]);

  const visibleError = localError ?? error;

  function validate(): boolean {
    if (!Number.isInteger(score) || score < 1 || score > 5) {
      setLocalError("Please select a rating from 1 to 5 stars.");
      return false;
    }

    if (comment.length > 1000) {
      setLocalError(`Your comment is too long. Maximum 1,000 characters.`);
      return false;
    }

    setLocalError(null);
    return true;
  }

  async function handleSubmit() {
    if (!validate()) {
      return;
    }

    try {
      if (hasRating) {
        await onUpdate(score, comment);
        setEditing(false);
        return;
      }

      await onCreate(score, comment);
    } catch {
      // The hook owns the actual error state.
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete your review?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await onDelete();
      setEditing(false);
    } catch {
      // The hook owns the actual error state.
    }
  }

  if (loading) {
    return (
      <section className="mt-10 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
        <div className="h-4 w-32 animate-pulse rounded bg-white/10" />
        <div className="mt-5 h-10 w-full animate-pulse rounded-2xl bg-white/5" />
        <div className="mt-3 h-24 w-full animate-pulse rounded-2xl bg-white/5" />
      </section>
    );
  }

  return (
    <section className="mt-10 rounded-[30px] border border-amber-400/10 bg-gradient-to-br from-amber-400/[0.06] via-[#101827] to-[#0f1927] p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-amber-300">
            Your review
          </p>

          <h3 className="mt-2 text-xl font-bold text-white">
            {hasRating ? "Your provider review" : "Rate your provider"}
          </h3>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
            {hasRating
              ? "Share your experience or update your review anytime."
              : "Your feedback helps other customers choose trusted professionals."}
          </p>
        </div>

        {hasRating && !editing && (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setEditing(true);
                setLocalError(null);
              }}
              disabled={busy}
              aria-label="Edit review"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-amber-400/20 hover:bg-amber-400/[0.06] hover:text-amber-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Pencil className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              aria-label="Delete review"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/10 bg-red-400/[0.04] text-red-300 transition hover:border-red-400/20 hover:bg-red-400/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {hasRating && !editing ? (
        <div className="mt-6">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }, (_, index) => (
              <Star
                key={index}
                className={`h-5 w-5 ${
                  index < rating.score
                    ? "fill-amber-300 text-amber-300"
                    : "text-white/15"
                }`}
              />
            ))}

            <span className="ml-2 text-sm font-semibold text-white">
              {rating.score}/5
            </span>
          </div>

          {rating.comment ? (
            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-sm leading-6 text-slate-300">
                {rating.comment}
              </p>
            </div>
          ) : (
            <p className="mt-5 text-sm text-slate-500">
              You left a rating without a written comment.
            </p>
          )}

          <p className="mt-4 text-xs text-slate-500">
            Reviewed {new Date(rating.updatedAt).toLocaleDateString()}
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-300">Rating</p>

            <div className="flex items-center gap-2">
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;
                const selected = value <= score;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setScore(value);
                      setLocalError(null);
                    }}
                    disabled={busy}
                    aria-label={`${value} star${value === 1 ? "" : "s"}`}
                    aria-pressed={selected}
                    className="rounded-xl p-1 transition hover:bg-amber-400/[0.08] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Star
                      className={`h-7 w-7 transition ${
                        selected
                          ? "fill-amber-300 text-amber-300"
                          : "text-white/15 hover:text-amber-300/60"
                      }`}
                    />
                  </button>
                );
              })}

              {score > 0 && (
                <span className="ml-2 text-sm font-semibold text-amber-300">
                  {score}/5
                </span>
              )}
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-300">Comment</p>

              <span
                className={`text-xs ${
                  comment.length > 1000 ? "text-red-300" : "text-slate-500"
                }`}
              >
                {comment.length}/1000
              </span>
            </div>

            <textarea
              value={comment}
              onChange={(event) => {
                setComment(event.target.value);
                setLocalError(null);
              }}
              maxLength={1000}
              rows={5}
              disabled={busy}
              placeholder="Tell us about your experience with the provider..."
              className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-amber-400/25 focus:bg-white/[0.04] disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>

          {visibleError && (
            <div className="mt-4 rounded-2xl border border-red-400/15 bg-red-400/[0.05] px-4 py-3">
              <p className="text-sm text-red-300">{visibleError}</p>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            {editing && (
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setScore(rating?.score ?? 0);
                  setComment(rating?.comment ?? "");
                  setLocalError(null);
                }}
                disabled={busy}
                className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Cancel
              </button>
            )}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={busy || score === 0}
              className="flex-1 rounded-2xl bg-amber-300 px-5 py-3 text-sm font-bold text-[#161107] transition hover:bg-amber-200 hover:shadow-[0_0_25px_rgba(252,211,77,0.12)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {actionLoading
                ? editing
                  ? "Updating..."
                  : "Submitting..."
                : editing
                  ? "Update Review"
                  : "Submit Review"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
