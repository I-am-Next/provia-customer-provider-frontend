"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ratingService } from "@/api/services/rating.service";
import type { ProviderRatingSummary, Rating } from "@/api/types/rating";

type Options = {
  providerId?: string;
  enabled?: boolean;
  pageSize?: number;
};

type ReviewsState = {
  content: Rating[];
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
};

const createEmptyReviews = (size: number): ReviewsState => ({
  content: [],
  page: 0,
  size,
  totalPages: 0,
  totalElements: 0,
});

export function useProviderRatings({
  providerId,
  enabled = true,
  pageSize = 10,
}: Options) {
  const [summary, setSummary] = useState<ProviderRatingSummary | null>(null);

  const [reviews, setReviews] = useState<ReviewsState>(
    createEmptyReviews(pageSize),
  );

  const [loading, setLoading] = useState(Boolean(providerId && enabled));
  const [reviewsLoading, setReviewsLoading] = useState(
    Boolean(providerId && enabled),
  );

  const [error, setError] = useState<string | null>(null);
  const [reviewsError, setReviewsError] = useState<string | null>(null);

  const summaryRequestId = useRef(0);
  const reviewsRequestId = useRef(0);

  const loadSummary = useCallback(async () => {
    const requestId = ++summaryRequestId.current;

    if (!providerId || !enabled) {
      setSummary(null);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await ratingService.getProviderRatingSummary(providerId);

      if (requestId === summaryRequestId.current) {
        setSummary(result);
      }
    } catch (cause) {
      if (requestId === summaryRequestId.current) {
        setSummary(null);
        setError(
          cause instanceof Error
            ? cause.message
            : "Failed to load provider rating.",
        );
      }
    } finally {
      if (requestId === summaryRequestId.current) {
        setLoading(false);
      }
    }
  }, [providerId, enabled]);

  const loadReviews = useCallback(
    async (page = 0) => {
      const requestId = ++reviewsRequestId.current;

      if (!providerId || !enabled) {
        setReviews(createEmptyReviews(pageSize));
        setReviewsLoading(false);
        setReviewsError(null);
        return;
      }

      setReviewsLoading(true);
      setReviewsError(null);

      try {
        const result = await ratingService.getProviderReviews(
          providerId,
          page,
          pageSize,
        );

        if (requestId !== reviewsRequestId.current) return;

        setReviews({
          content: result.content,
          page: result.page,
          size: result.size,
          totalPages: result.totalPages,
          totalElements: result.totalElements,
        });
      } catch (cause) {
        if (requestId !== reviewsRequestId.current) return;

        setReviews(createEmptyReviews(pageSize));
        setReviewsError(
          cause instanceof Error
            ? cause.message
            : "Failed to load provider reviews.",
        );
      } finally {
        if (requestId === reviewsRequestId.current) {
          setReviewsLoading(false);
        }
      }
    },
    [providerId, enabled, pageSize],
  );

  useEffect(() => {
    void loadSummary();
    void loadReviews(0);

    return () => {
      summaryRequestId.current += 1;
      reviewsRequestId.current += 1;
    };
  }, [loadSummary, loadReviews]);

  const nextPage = useCallback(() => {
    if (reviews.page + 1 < reviews.totalPages) {
      void loadReviews(reviews.page + 1);
    }
  }, [loadReviews, reviews.page, reviews.totalPages]);

  const previousPage = useCallback(() => {
    if (reviews.page > 0) {
      void loadReviews(reviews.page - 1);
    }
  }, [loadReviews, reviews.page]);

  const refresh = useCallback(async () => {
    await Promise.all([loadSummary(), loadReviews(reviews.page)]);
  }, [loadSummary, loadReviews, reviews.page]);

  return {
    summary,
    reviews: reviews.content,
    page: reviews.page,
    totalPages: reviews.totalPages,
    totalElements: reviews.totalElements,
    loading,
    reviewsLoading,
    error,
    reviewsError,
    hasPreviousPage: reviews.page > 0,
    hasNextPage: reviews.page + 1 < reviews.totalPages,
    nextPage,
    previousPage,
    refresh,
  };
}
