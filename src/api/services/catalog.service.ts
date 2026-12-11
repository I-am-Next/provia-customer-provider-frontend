import { apiClient } from "@/api/axios/client";

import type {
  CatalogCategory,
  CatalogCategoryDetails,
  CatalogSkill,
} from "@/api/types/catalog";

type ApiResponse<T> = {
  success: boolean;
  data: T;
  error?: unknown;
};

function getErrorMessage(error: unknown, fallback: string): string {
  if (typeof error === "string" && error.trim()) {
    return error;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message;
  }

  return fallback;
}

function unwrapResponse<T>(
  result: ApiResponse<T> | undefined,
  fallback: string,
): T {
  if (!result?.success) {
    throw new Error(getErrorMessage(result?.error, fallback));
  }

  if (result.data === undefined || result.data === null) {
    throw new Error(fallback);
  }

  return result.data;
}

export const catalogService = {
  /**
   * GET /catalog/categories
   */
  async getCategories(): Promise<CatalogCategory[]> {
    const response = await apiClient.get<ApiResponse<CatalogCategory[]>>(
      "/catalog/categories",
    );

    const categories = unwrapResponse(
      response.data,
      "Unable to retrieve service categories.",
    );

    if (!Array.isArray(categories)) {
      throw new Error("Invalid category response received from the server.");
    }

    return categories.filter((category) => category.active === true);
  },

  /**
   * GET /catalog/categories/{id}
   */
  async getCategory(id: string): Promise<CatalogCategoryDetails> {
    if (!id?.trim()) {
      throw new Error("A category ID is required.");
    }

    const response = await apiClient.get<
      ApiResponse<CatalogCategoryDetails>
    >(`/catalog/categories/${encodeURIComponent(id)}`);

    const category = unwrapResponse(
      response.data,
      "Unable to retrieve category details.",
    );

    if (!Array.isArray(category.services)) {
      throw new Error("Invalid category details received from the server.");
    }

    return {
      ...category,
      services: category.services.filter((service) => service.active === true),
    };
  },

  /**
   * GET /catalog/categories/{categoryId}/skills
   *
   * Returns active canonical skills belonging to a category.
   */
  async getCategorySkills(categoryId: string): Promise<CatalogSkill[]> {
    if (!categoryId?.trim()) {
      throw new Error("A category ID is required.");
    }

    const response = await apiClient.get<ApiResponse<CatalogSkill[]>>(
      `/catalog/categories/${encodeURIComponent(categoryId)}/skills`,
    );

    const skills = unwrapResponse(
      response.data,
      "Unable to retrieve skills for this category.",
    );

    if (!Array.isArray(skills)) {
      throw new Error("Invalid skill catalogue response.");
    }

    return skills.filter(
      (skill) => skill.active && skill.categoryId === categoryId,
    );
  },
};
