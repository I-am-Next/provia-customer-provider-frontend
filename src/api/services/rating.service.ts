import { apiClient } from "@/api/axios/client";

import type {
  CreateRatingRequest,
  ProviderRatingSummary,
  ProviderReviewsResponse,
  Rating,
  UpdateRatingRequest,
} from "@/api/types/rating";

export const ratingService = {
  async createRating(request: CreateRatingRequest): Promise<Rating> {
    const response = await apiClient.post("/ratings", request);

    return response.data.data ?? response.data;
  },

  async getRating(ratingId: string): Promise<Rating> {
    const response = await apiClient.get(`/ratings/${ratingId}`);

    return response.data.data ?? response.data;
  },

  async getRatingByBooking(bookingId: string): Promise<Rating | null> {
    try {
      const response = await apiClient.get(`/ratings/bookings/${bookingId}`);

      return response.data.data ?? response.data;
    } catch (error: unknown) {
      if (typeof error === "object" && error !== null && "response" in error) {
        const response = (
          error as {
            response?: {
              status?: number;
            };
          }
        ).response;

        if (response?.status === 404) {
          return null;
        }
      }

      throw error;
    }
  },

  async updateRating(
    ratingId: string,
    request: UpdateRatingRequest,
  ): Promise<Rating> {
    const response = await apiClient.put(`/ratings/${ratingId}`, request);

    return response.data.data ?? response.data;
  },

  async deleteRating(ratingId: string): Promise<void> {
    await apiClient.delete(`/ratings/${ratingId}`);
  },

  async getProviderRatingSummary(
    providerId: string,
  ): Promise<ProviderRatingSummary> {
    const response = await apiClient.get(
      `/ratings/providers/${providerId}/summary`,
    );

    return response.data.data ?? response.data;
  },

  async getProviderReviews(
    providerId: string,
    page = 0,
    size = 10,
  ): Promise<ProviderReviewsResponse> {
    const response = await apiClient.get(
      `/ratings/providers/${providerId}/reviews`,
      {
        params: {
          page,
          size,
        },
      },
    );

    return response.data.data ?? response.data;
  },
};
