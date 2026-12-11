"use client";

import { useEffect, useRef, useState } from "react";
import { ImageOff } from "lucide-react";

import type { PublicMedia } from "@/api/types/media";
import { mediaService } from "@/api/services/media.service";

type Props = {
  media: PublicMedia[];
  isLoading?: boolean;
};

export default function ProviderGallery({ media, isLoading = false }: Props) {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    galleryRef.current?.scrollTo({ left: 0 });
  }, [media]);

  function handleScroll() {
    const element = galleryRef.current;

    if (!element || element.clientWidth <= 0) return;

    const index = Math.round(element.scrollLeft / element.clientWidth);

    setActiveIndex(Math.max(0, Math.min(index, media.length - 1)));
  }

  if (isLoading) {
    return (
      <div className="h-[180px] animate-pulse rounded-[22px] bg-[#08251B] sm:h-[220px] lg:h-[280px]" />
    );
  }

  if (media.length === 0) {
    return (
      <div className="flex h-[180px] flex-col items-center justify-center gap-2 rounded-[22px] border border-[#174735] bg-[#061E17] text-[#78998A] sm:h-[220px] lg:h-[280px]">
        <ImageOff size={30} className="text-[#20D99B]/70" />
        <p className="text-xs">No portfolio photos yet</p>
      </div>
    );
  }

  return (
    <section className="relative">
      <div
        ref={galleryRef}
        onScroll={handleScroll}
        className="flex h-[180px] snap-x snap-mandatory overflow-x-auto rounded-[22px] border border-[#174735] scrollbar-none sm:h-[220px] lg:h-[280px] 2xl:h-[300px]"
      >
        {media.map((item) => (
          <div
            key={item.mediaId}
            className="relative h-full w-full shrink-0 snap-center bg-[#061E17]"
          >
            <img
              src={mediaService.getMediaContentUrl(item.mediaId)}
              alt="Provider portfolio work"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#03140F]/25 to-transparent" />
          </div>
        ))}
      </div>

      {media.length > 1 && (
        <>
          <div className="absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#03140F]/85 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur">
            {activeIndex + 1} / {media.length}
          </div>

          <div className="mt-3 flex justify-center gap-1.5">
            {media.map((item, index) => (
              <span
                key={item.mediaId}
                className={`h-1.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "w-6 bg-[#20D99B]"
                    : "w-1.5 bg-[#315D49]"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
