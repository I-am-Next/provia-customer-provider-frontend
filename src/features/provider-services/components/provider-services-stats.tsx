"use client";

import { BriefcaseBusiness, CheckCircle2, CircleOff } from "lucide-react";

type Props = {
  total: number;
  active: number;
  inactive: number;
  loading?: boolean;
};

export default function ProviderServicesStats({
  total,
  active,
  inactive,
  loading = false,
}: Props) {
  const stats = [
    {
      icon: BriefcaseBusiness,
      label: "Total services",
      value: total,
      iconColor: "text-[#C5D8CE]",
      iconBackground: "bg-white/[0.07]",
      accent: "border-[#365447]/60",
    },
    {
      icon: CheckCircle2,
      label: "Active",
      value: active,
      iconColor: "text-[#51E1A9]",
      iconBackground: "bg-emerald-400/[0.10]",
      accent: "border-emerald-400/[0.13]",
    },
    {
      icon: CircleOff,
      label: "Inactive",
      value: inactive,
      iconColor: "text-[#E8C45D]",
      iconBackground: "bg-amber-300/[0.09]",
      accent: "border-amber-300/[0.12]",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.label}
            className={`min-w-0 rounded-[17px] border ${stat.accent} bg-gradient-to-br from-[#0D3025] to-[#09251F] p-3 shadow-[0_6px_18px_rgba(0,0,0,0.08)] sm:rounded-[19px] sm:p-3.5`}
          >
            <div
              className={`flex h-7 w-7 items-center justify-center rounded-[10px] ${stat.iconBackground} ${stat.iconColor}`}
            >
              <Icon size={14} strokeWidth={1.9} />
            </div>

            <p className="mt-2.5 truncate text-[9px] font-medium text-[#91B4A2] sm:text-[10px]">
              {stat.label}
            </p>

            <p
              className={`mt-1 text-[23px] font-semibold leading-none tracking-[-0.04em] text-[#F2F8F3] sm:text-[26px] ${
                loading ? "animate-pulse" : ""
              }`}
            >
              {loading ? "—" : stat.value}
            </p>
          </article>
        );
      })}
    </div>
  );
}
