"use client";

import {
  BriefcaseBusiness,
  Clock3,
  MapPinned,
  Wrench,
  Info,
} from "lucide-react";

export default function ProviderBusinessCard() {
  const details = [
    {
      icon: <BriefcaseBusiness size={20} />,
      label: "Business Name",
      value: "Not configured",
    },
    {
      icon: <Clock3 size={20} />,
      label: "Experience",
      value: "Not provided",
    },
    {
      icon: <MapPinned size={20} />,
      label: "Service Radius",
      value: "Not configured",
    },
    {
      icon: <Wrench size={20} />,
      label: "Primary Category",
      value: "Not configured",
    },
  ];

  return (
    <section className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
      <div className="mb-6">
        <p className="text-sm text-emerald-400">Professional Information</p>

        <h2 className="mt-2 text-2xl font-black text-white">
          Business Details
        </h2>
      </div>

      <div className="divide-y divide-white/10">
        {details.map((item) => (
          <div key={item.label} className="flex items-center gap-4 py-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-400">
              {item.icon}
            </div>

            <div>
              <p className="text-sm text-white/45">{item.label}</p>

              <p className="mt-1 text-base font-semibold text-white">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-400/10 bg-emerald-400/5 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-emerald-400" />

        <p className="text-sm leading-6 text-slate-400">
          Business profile editing will be available when provider profile
          retrieval and update functionality is connected.
        </p>
      </div>
    </section>
  );
}
