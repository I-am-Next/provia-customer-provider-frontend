"use client";

type SearchPaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export function SearchPagination({
  page,
  totalPages,
  onPageChange,
}: SearchPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Search result pages"
      className="mt-7 flex items-center justify-between gap-3"
    >
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 0}
        className="
          rounded-xl border border-[#285943]
          bg-[#103629] px-4 py-2.5
          text-[11px] font-semibold text-[#DCE9DF]
          transition hover:bg-[#164332]
          disabled:cursor-not-allowed disabled:opacity-40
        "
      >
        Previous
      </button>

      <span className="text-[11px] font-medium text-[#A9C0B2]">
        Page {page + 1} of {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages - 1}
        className="
          rounded-xl border border-[#285943]
          bg-[#103629] px-4 py-2.5
          text-[11px] font-semibold text-[#DCE9DF]
          transition hover:bg-[#164332]
          disabled:cursor-not-allowed disabled:opacity-40
        "
      >
        Next
      </button>
    </nav>
  );
}
