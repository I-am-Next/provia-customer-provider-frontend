import { BriefcaseBusiness, ShieldCheck, Star } from "lucide-react";

import type { PublicProviderProfile } from "@/api/types/provider";

type Props = {
  provider: PublicProviderProfile;
};

export default function ProviderStats({ provider }: Props) {
  const stats = [
    {
      icon: Star,
      label: "Rating",
      value:
        provider.ratingCount > 0 ? provider.averageRating.toFixed(1) : "New",
      detail: `${provider.ratingCount} reviews`,
    },
    {
      icon: BriefcaseBusiness,
      label: "Experience",
      value:
        provider.yearsOfExperience === null
          ? "Not stated"
          : `${provider.yearsOfExperience} years`,
      detail: "Professional experience",
    },
    {
      icon: ShieldCheck,
      label: "Verification",
      value: provider.verified ? "Verified" : "Unverified",
      detail: "Provider status",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4">
      {stats.map(({ icon: Icon, label, value, detail }) => (
        <div
          key={label}
          className="min-w-0 rounded-2xl border border-[#174735] bg-[#041A13] p-3 sm:p-4"
        >
          <Icon size={17} className="text-[#20D99B]" />
          <p className="mt-3 text-[9px] uppercase tracking-wider text-[#78998A]">
            {label}
          </p>
          <p className="mt-1 truncate text-[13px] font-bold text-[#EDF7F0] sm:text-base">
            {value}
          </p>
          <p className="mt-1 truncate text-[9px] text-[#78998A] sm:text-[10px]">
            {detail}
          </p>
        </div>
      ))}
    </div>
  );
}
