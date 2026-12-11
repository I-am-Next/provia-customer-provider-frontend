"use client";

import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { catalogAutocompleteService } from "@/api/services/catalog-autocomplete.service";

export function useCatalogAutocomplete(query: string) {
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [query]);

  return useQuery({
    queryKey: ["catalog", "autocomplete", debouncedQuery],

    queryFn: () => catalogAutocompleteService.autocomplete(debouncedQuery),

    enabled: debouncedQuery.length >= 2,

    staleTime: 60 * 1000,
    retry: 1,
  });
}
