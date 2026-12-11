"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface NotificationPaginationProps {
  page: number;
  totalPages: number;
  totalElements: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
}

export default function NotificationPagination({
  page,
  totalPages,
  totalElements,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
}: NotificationPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div
      className="
        rounded-[26px]
        border
        border-white/[0.06]
        bg-[#101b2a]
        px-4
        py-3
      "
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">
            Page {page + 1} of {totalPages}
          </p>

          <p className="mt-0.5 text-[10px] text-slate-600">
            {totalElements} notification
            {totalElements === 1 ? "" : "s"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Previous */}
          <button
            type="button"
            disabled={!hasPreviousPage}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
            className={`
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              transition
              ${
                hasPreviousPage
                  ? "bg-emerald-400 text-[#071421] hover:bg-emerald-300"
                  : "border border-white/[0.06] bg-white/[0.03] text-slate-600"
              }
              disabled:cursor-not-allowed
            `}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Next */}
          <button
            type="button"
            disabled={!hasNextPage}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
            className={`
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-xl
              transition
              ${
                hasNextPage
                  ? "bg-emerald-400 text-[#071421] hover:bg-emerald-300"
                  : "border border-white/[0.06] bg-white/[0.03] text-slate-600"
              }
              disabled:cursor-not-allowed
            `}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
