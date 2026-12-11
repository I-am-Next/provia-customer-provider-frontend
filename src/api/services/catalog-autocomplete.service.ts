import { apiClient } from "@/api/axios/client";

export type CatalogSuggestion = {
  type: "CATEGORY" | "SERVICE";
  id: string;
  name: string;
  categoryId: string | null;
  categoryName: string | null;
  description: string | null;
};

export type CatalogAutocompleteResponse = {
  suggestions: CatalogSuggestion[];
};

export const catalogAutocompleteService = {
  async autocomplete(query: string): Promise<CatalogSuggestion[]> {
    const response = await apiClient.get<CatalogAutocompleteResponse>(
      "/search/catalog/autocomplete",
      {
        params: { query },
      },
    );

    return response.data.suggestions ?? [];
  },
};
