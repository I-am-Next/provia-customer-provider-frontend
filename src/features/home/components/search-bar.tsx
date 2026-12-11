"use client";

import { SearchInput } from "@/features/search/components/search-input";

export function SearchBar() {
  return (
    <div className="w-full">
      <SearchInput initialValue="" variant="home" />
    </div>
  );
}
