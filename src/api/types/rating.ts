export type RatingReviewerRole = "CUSTOMER" | "PROVIDER";

export type Rating = {
  id: string;
  bookingId: string;

  reviewerUserId: string;
  reviewerRole: RatingReviewerRole;

  revieweeUserId: string;
  revieweeRole: RatingReviewerRole;

  score: number;
  comment?: string | null;

  createdAt: string;
  updatedAt: string;
};

export type ProviderRatingSummary = {
  providerId: string;
  averageRating: number;
  totalRatings: number;
};

export type ProviderReviewsResponse = ProviderRatingSummary & {
  content: Rating[];
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
};

export type CreateRatingRequest = {
  bookingId: string;
  score: number;
  comment?: string;
};

export type UpdateRatingRequest = {
  score: number;
  comment?: string;
};

export type PublicProviderReview = {
  id: string;
  reviewerRole: RatingReviewerRole;
  score: number;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PublicProviderReviewsResponse = {
  providerId: string;
  averageRating: number;
  totalRatings: number;
  content: PublicProviderReview[];
  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
};
