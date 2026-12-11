"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Loader2,
  Layers3,
  Search,
  Wrench,
  X,
  ArrowUpRight,
} from "lucide-react";

import { useCatalogAutocomplete } from "@/features/search/hooks/use-catalog-autocomplete";
import type { CatalogSuggestion } from "@/api/services/catalog-autocomplete.service";

interface SearchInputProps {
  initialValue?: string;
  variant?: "default" | "home";
}

export function SearchInput({
  initialValue = "",
  variant = "default",
}: SearchInputProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  const [searchTerm, setSearchTerm] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { data: suggestions = [], isFetching } =
    useCatalogAutocomplete(searchTerm);

  useEffect(() => {
    setSearchTerm(initialValue);
  }, [initialValue]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function navigateToSearch(suggestion?: CatalogSuggestion) {
    const query = (suggestion?.name ?? searchTerm).trim();

    if (!query) return;

    const params = new URLSearchParams();
    params.set("q", query);

    if (suggestion?.type === "CATEGORY") {
      params.set("categoryId", suggestion.id);
    }

    if (suggestion?.type === "SERVICE") {
      params.set("serviceItemId", suggestion.id);
    }

    setSearchTerm(query);
    setIsOpen(false);
    setActiveIndex(-1);

    router.push(`/search?${params.toString()}`);
  }

  function submitSearch(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    const matchingSuggestion =
      suggestions.find((item) => item.type === "CATEGORY") ??
      suggestions.find((item) => item.type === "SERVICE");

    navigateToSearch(matchingSuggestion);
  }

  function selectSuggestion(suggestion: CatalogSuggestion) {
    navigateToSearch(suggestion);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!isOpen || suggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        current < suggestions.length - 1 ? current + 1 : 0,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        current > 0 ? current - 1 : suggestions.length - 1,
      );
    }

    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectSuggestion(suggestions[activeIndex]);
    }
  }

  const isHome = variant === "home";

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={submitSearch} className="flex w-full items-stretch gap-2">
        <div
          className={`
            flex min-h-[54px] min-w-0 flex-1 items-center gap-3
            rounded-2xl border border-[#087A55]/75
            bg-[#041710]/85 px-4
            shadow-[0_12px_35px_rgba(0,0,0,0.22)]
            transition-all duration-200
            focus-within:border-[#00E5A0]
            focus-within:shadow-[0_0_22px_rgba(0,229,160,0.09)]
            ${isHome ? "sm:min-h-[60px]" : ""}
          `}
        >
          <Search className="h-5 w-5 shrink-0 text-[#39FFC0]" />

          <input
            type="search"
            value={searchTerm}
            onFocus={() => setIsOpen(true)}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setIsOpen(true);
              setActiveIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              isHome
                ? "Search services or professionals..."
                : "What service do you need?"
            }
            aria-label="Search services or professionals"
            aria-autocomplete="list"
            aria-expanded={isOpen && suggestions.length > 0}
            aria-controls="catalog-search-suggestions"
            className="
              w-full min-w-0 bg-transparent
              text-[13px] text-[#F4FFF8]
              outline-none placeholder:text-[#789889]
              sm:text-sm
            "
          />

          {isFetching && (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#39FFC0]" />
          )}

          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setIsOpen(false);
                setActiveIndex(-1);
              }}
              aria-label="Clear search"
              className="
                flex h-8 w-8 shrink-0 items-center justify-center
                rounded-lg border border-transparent
                bg-transparent text-[#8BFFD5]
                transition hover:border-[#087A55] hover:text-white
              "
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {!isHome && (
            <button
              type="submit"
              disabled={!searchTerm.trim()}
              className="
                inline-flex h-10 shrink-0 items-center justify-center
                rounded-xl border border-[#00E5A0]/60
                bg-transparent px-4
                text-xs font-semibold text-[#8BFFD5]
                transition hover:border-[#39FFC0]
                hover:bg-[#00E5A0]/[0.06]
                disabled:cursor-not-allowed disabled:opacity-40
              "
            >
              Search
            </button>
          )}
        </div>

        {isHome && (
          <button
            type="submit"
            disabled={!searchTerm.trim()}
            aria-label="Search"
            className="
              flex min-h-[54px] w-[54px] shrink-0
              items-center justify-center rounded-2xl
              border border-[#00E5A0]/70
              bg-transparent text-[#39FFC0]
              shadow-[0_0_18px_rgba(0,229,160,0.07)]
              transition-all duration-200
              hover:border-[#39FFC0]
              hover:bg-[#00E5A0]/[0.07]
              hover:shadow-[0_0_22px_rgba(0,229,160,0.13)]
              active:scale-[0.97]
              disabled:cursor-not-allowed disabled:opacity-40
              sm:min-h-[60px] sm:w-[60px]
            "
          >
            <Search className="h-5 w-5" />
          </button>
        )}
      </form>

      {isOpen && searchTerm.trim().length >= 2 && (
        <div
          id="catalog-search-suggestions"
          className="
            absolute left-0 right-0 top-full z-50 mt-2
            overflow-hidden rounded-2xl
            border border-[#087A55]/80
            bg-[#061812]
            shadow-[0_24px_60px_rgba(0,0,0,0.55)]
          "
          role="listbox"
          aria-label="Search suggestions"
        >
          {suggestions.length > 0 ? (
            <div className="py-2">
              {suggestions.map((suggestion, index) => {
                const isActive = activeIndex === index;
                const isCategory = suggestion.type === "CATEGORY";

                return (
                  <button
                    key={`${suggestion.type}-${suggestion.id}`}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectSuggestion(suggestion)}
                    className={`
                      flex w-full items-center gap-3 px-4 py-3
                      text-left transition
                      ${
                        isActive
                          ? "bg-[#00E5A0]/[0.08]"
                          : "bg-transparent hover:bg-[#00E5A0]/[0.045]"
                      }
                    `}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#087A55]/70 bg-transparent text-[#39FFC0]">
                      {isCategory ? (
                        <Layers3 className="h-4 w-4" />
                      ) : (
                        <Wrench className="h-4 w-4" />
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold text-[#F4FFF8]">
                        {suggestion.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[10px] text-[#8EAD9C]">
                        {isCategory
                          ? "Service category"
                          : suggestion.categoryName || "Service"}
                      </span>
                    </span>

                    <span className="flex items-center gap-1 text-[9px] font-medium text-[#A8CDB8]">
                      {isCategory ? "Category" : "Service"}
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>
                );
              })}
            </div>
          ) : !isFetching ? (
            <p className="px-4 py-4 text-[11px] text-[#A8CDB8]">
              No suggestions found. Press Search to search for this term.
            </p>
          ) : (
            <p className="px-4 py-4 text-[11px] text-[#A8CDB8]">
              Finding suggestions...
            </p>
          )}
        </div>
      )}
    </div>
  );
}
