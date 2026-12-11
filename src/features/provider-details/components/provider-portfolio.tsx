import { ImageOff } from "lucide-react";

import type { PublicMedia } from "@/api/types/media";
import { mediaService } from "@/api/services/media.service";

type Props = {
  media: PublicMedia[];
  isLoading?: boolean;
};

export default function ProviderPortfolio({ media, isLoading = false }: Props) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 sm:p-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="aspect-square animate-pulse rounded-2xl bg-[#08251B]"
          />
        ))}
      </div>
    );
  }

  if (media.length === 0) {
    return (
      <div className="px-5 py-14 text-center">
        <ImageOff className="mx-auto text-[#20D99B]" size={30} />
        <h3 className="mt-3 text-sm font-semibold text-[#EDF7F0]">
          No portfolio photos yet
        </h3>
        <p className="mt-2 text-xs text-[#91AA9B]">
          This provider has not uploaded any public work samples.
        </p>
      </div>
    );
  }

  return (
    <section className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 sm:p-6">
      {media.map((item) => (
        <div
          key={item.mediaId}
          className="aspect-square overflow-hidden rounded-2xl border border-[#174735] bg-[#041A13]"
        >
          <img
            src={mediaService.getMediaContentUrl(item.mediaId)}
            alt="Provider portfolio work"
            className="h-full w-full object-cover transition duration-300 hover:scale-105"
          />
        </div>
      ))}
    </section>
  );
}
