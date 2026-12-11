"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ratingService } from "@/api/services/rating.service";
import type { Rating } from "@/api/types/rating";

type Options = {
  bookingId: string;
  enabled?: boolean;
};

type RatingInput = {
  score: number;
  comment?: string;
};

export function useRating({ bookingId, enabled = true }: Options) {
  const [rating, setRating] = useState<Rating | null>(null);
  const [loading, setLoading] = useState(Boolean(bookingId && enabled));
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const validateRatingInput = useCallback((input: RatingInput) => {
    if (!Number.isInteger(input.score) || input.score < 1 || input.score > 5) {
      throw new Error("Rating score must be a whole number between 1 and 5.");
    }

    if (input.comment && input.comment.length > 1000) {
      throw new Error("Comment must not exceed 1000 characters.");
    }
  }, []);

  const loadRating = useCallback(async () => {
    const currentRequest = ++requestId.current;

    if (!bookingId || !enabled) {
      setRating(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await ratingService.getRatingByBooking(bookingId);

      if (currentRequest === requestId.current) {
        setRating(result);
      }
    } catch (cause) {
      if (currentRequest === requestId.current) {
        setRating(null);
        setError(
          cause instanceof Error
            ? cause.message
            : "Failed to load booking rating.",
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, [bookingId, enabled]);

  useEffect(() => {
    void loadRating();

    return () => {
      requestId.current += 1;
    };
  }, [loadRating]);

  const createRating = useCallback(
    async ({ score, comment }: RatingInput) => {
      validateRatingInput({ score, comment });

      if (!bookingId) {
        throw new Error("Booking ID is required to submit a rating.");
      }

      if (rating) {
        throw new Error("A rating already exists for this booking.");
      }

      try {
        setActionLoading(true);
        setError(null);

        const result = await ratingService.createRating({
          bookingId,
          score,
          comment: comment?.trim() || undefined,
        });

        setRating(result);
        return result;
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : "Failed to create rating.",
        );
        throw cause;
      } finally {
        setActionLoading(false);
      }
    },
    [bookingId, rating, validateRatingInput],
  );

  const updateRating = useCallback(
    async ({ score, comment }: RatingInput) => {
      validateRatingInput({ score, comment });

      if (!rating) {
        throw new Error("No rating exists for this booking.");
      }

      try {
        setActionLoading(true);
        setError(null);

        const result = await ratingService.updateRating(rating.id, {
          score,
          comment: comment?.trim() || undefined,
        });

        setRating(result);
        return result;
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : "Failed to update rating.",
        );
        throw cause;
      } finally {
        setActionLoading(false);
      }
    },
    [rating, validateRatingInput],
  );

  const deleteRating = useCallback(async () => {
    if (!rating) {
      throw new Error("No rating exists for this booking.");
    }

    try {
      setActionLoading(true);
      setError(null);

      await ratingService.deleteRating(rating.id);
      setRating(null);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Failed to delete rating.",
      );
      throw cause;
    } finally {
      setActionLoading(false);
    }
  }, [rating]);

  return {
    rating,
    loading,
    actionLoading,
    error,
    hasRating: rating !== null,
    refresh: loadRating,
    createRating,
    updateRating,
    deleteRating,
  };
}
