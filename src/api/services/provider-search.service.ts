import { apiClient } from "@/api/axios/client";
import type {
  ProviderSearchPage,
  ProviderSearchParams,
} from "@/api/types/provider-search";

export async function searchProviders(
  params: ProviderSearchParams = {},
): Promise<ProviderSearchPage> {
  const response = await apiClient.get<ProviderSearchPage>(
    "/search/providers",
    {
      params: {
        page: params.page ?? 0,
        size: params.size ?? 10,
        sort: params.sort ?? "relevance",
        active: params.active ?? true,

        ...(params.query && { query: params.query }),
        ...(params.categoryId && { categoryId: params.categoryId }),
        ...(params.serviceItemId && {
          serviceItemId: params.serviceItemId,
        }),
        ...(params.minPrice !== undefined && {
          minPrice: params.minPrice,
        }),
        ...(params.maxPrice !== undefined && {
          maxPrice: params.maxPrice,
        }),
        ...(params.minRating !== undefined && {
          minRating: params.minRating,
        }),
        ...(params.verified !== undefined && {
          verified: params.verified,
        }),
        ...(params.city && { city: params.city }),
        ...(params.state && { state: params.state }),
        ...(params.country && { country: params.country }),
        ...(params.countryCode && {
          countryCode: params.countryCode,
        }),
      },
    },
  );

  return response.data;
}
