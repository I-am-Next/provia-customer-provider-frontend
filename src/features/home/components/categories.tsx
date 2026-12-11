"use client";

import Link from "next/link";
import {
  ArrowRight,
  Scissors,
  Sparkles,
  Zap,
  Wrench,
  Car,
  Dumbbell,
  Laptop,
  BriefcaseBusiness,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";

import { useCatalogCategories } from "@/features/home/hooks/use-catalog-categories";

const categoryIcons: {
  keywords: string[];
  icon: LucideIcon;
}[] = [
  { keywords: ["beauty", "beautician", "hair", "salon"], icon: Scissors },
  { keywords: ["clean", "cleaning"], icon: Sparkles },
  { keywords: ["electric", "electrical"], icon: Zap },
  { keywords: ["plumb", "plumbing"], icon: Wrench },
  { keywords: ["car", "auto", "mechanic", "vehicle"], icon: Car },
  { keywords: ["fitness", "gym", "trainer"], icon: Dumbbell },
  { keywords: ["tech", "computer", "software"], icon: Laptop },
];

function getCategoryIcon(name: string): LucideIcon {
  const normalizedName = name.toLowerCase();

  const match = categoryIcons.find(({ keywords }) =>
    keywords.some((keyword) => normalizedName.includes(keyword)),
  );

  return match?.icon ?? BriefcaseBusiness;
}

export function Categories() {
  const {
    data: categories = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useCatalogCategories();

  return (
    <section className="w-full min-w-0">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold tracking-tight text-[#F4FFF8] sm:text-lg">
            Browse by category
          </h2>
          <p className="mt-1 text-[11px] text-[#8EAD9C]">
            Find the right service
          </p>
        </div>

        <Link
          href="/search"
          className="
            inline-flex min-h-9 shrink-0 items-center gap-1.5
            rounded-lg border border-[#087A55]/70
            bg-transparent px-3 py-2
            text-[11px] font-semibold text-[#8BFFD5]
            transition hover:border-[#39FFC0]
            hover:bg-[#00E5A0]/[0.05]
          "
        >
          View all
          <ArrowRight size={13} />
        </Link>
      </div>

      {isLoading && (
        <div
          className="flex gap-2.5 overflow-hidden sm:grid sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
          aria-label="Loading categories"
        >
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="
                h-[94px] w-[112px] shrink-0 animate-pulse
                rounded-2xl border border-[#174B36]
                bg-[#071D15]
                sm:w-auto
              "
            />
          ))}
        </div>
      )}

      {isError && !isLoading && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#754C43]/60 bg-[#201714]/80 p-4">
          <div>
            <p className="text-sm font-semibold text-[#F0E6E1]">
              Unable to load categories
            </p>
            <p className="mt-1 text-xs text-[#C3AFA7]">Please try again.</p>
          </div>

          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="
              inline-flex min-h-9 shrink-0 items-center gap-2
              rounded-lg border border-[#A16B5C]/70
              bg-transparent px-3 py-2
              text-xs font-semibold text-[#E9C8BC]
              transition hover:bg-white/[0.035]
              disabled:opacity-50
            "
          >
            <RefreshCw size={13} className={isFetching ? "animate-spin" : ""} />
            Retry
          </button>
        </div>
      )}

      {!isLoading && !isError && categories.length === 0 && (
        <div className="rounded-2xl border border-[#174B36] bg-[#071D15] px-4 py-7 text-center">
          <BriefcaseBusiness size={24} className="mx-auto text-[#39FFC0]" />
          <p className="mt-3 text-sm font-semibold text-[#E1EBE3]">
            No categories available
          </p>
        </div>
      )}

      {!isLoading && !isError && categories.length > 0 && (
        <div
          className="
            scrollbar-hide -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-2
            sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:px-0
            lg:grid-cols-4 xl:grid-cols-6
          "
        >
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.name);

            return (
              <Link
                key={category.id}
                href={`/marketplace/${category.id}`}
                className="
                  group flex min-h-[94px] w-[112px] shrink-0
                  flex-col items-center justify-center gap-2
                  rounded-2xl border border-[#174B36]
                  bg-[#061812]/85 px-2.5 py-3
                  text-center transition-all duration-200
                  hover:border-[#00E5A0]/70
                  hover:bg-[#00E5A0]/[0.045]
                  hover:shadow-[0_0_18px_rgba(0,229,160,0.055)]
                  sm:min-h-[106px] sm:w-auto
                "
              >
                <span
                  className="
                    flex h-9 w-9 items-center justify-center
                    rounded-xl border border-[#087A55]/70
                    bg-transparent text-[#39FFC0]
                    transition-colors
                    group-hover:border-[#00E5A0]
                  "
                >
                  <Icon size={18} strokeWidth={1.9} />
                </span>

                <span className="line-clamp-2 text-[11px] font-semibold leading-4 text-[#E5F5EA]">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
