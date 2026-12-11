"use client";

import { BriefcaseBusiness, CheckCircle2, Coins, Mail } from "lucide-react";

type Props = {
  requests: number;
  activeJobs: number;
  completedJobs: number;
  pendingEarnings: number | null;
  loading: boolean;
};

const currency = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

const statsConfig = [
  {
    label: "New requests",
    description: "Awaiting your response",
    icon: Mail,
    iconClass: "bg-[#173D30] text-[#A4C9B0]",
  },
  {
    label: "Active jobs",
    description: "Currently in progress",
    icon: BriefcaseBusiness,
    iconClass: "bg-[#173D30] text-[#A4C9B0]",
  },
  {
    label: "Completed",
    description: "Successfully completed",
    icon: CheckCircle2,
    iconClass: "bg-[#173D30] text-[#A4C9B0]",
  },
  {
    label: "Pending earnings",
    description: "Awaiting settlement",
    icon: Coins,
    iconClass: "bg-[#393523] text-[#D1BD82]",
  },
];

export default function ProviderDashboardStats({
  requests,
  activeJobs,
  completedJobs,
  pendingEarnings,
  loading,
}: Props) {
  const values = [
    String(requests),
    String(activeJobs),
    String(completedJobs),
    pendingEarnings === null ? "—" : `₦${currency.format(pendingEarnings)}`,
  ];

  return (
    <section aria-label="Business overview" className="w-full">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[17px] font-semibold tracking-[-0.45px] text-[#EDF3ED]">
            Your overview
          </h2>

          <p className="mt-1 text-[11px] text-[#91ADA0]">
            A snapshot of your business
          </p>
        </div>

        <span className="rounded-full border border-[#28533F] bg-[#103729] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#A8CDB5]">
          Business
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {statsConfig.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <article
              key={stat.label}
              className="flex min-h-[105px] min-w-0 items-center gap-3 rounded-[19px] border border-[#1B4939] bg-[linear-gradient(145deg,#103629_0%,#0A2A20_100%)] px-3 py-3 shadow-[0_7px_18px_rgba(0,0,0,0.10)]"
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${stat.iconClass}`}
              >
                <Icon size={17} strokeWidth={1.8} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-[19px] font-bold leading-tight tracking-[-0.5px] tabular-nums text-[#F0F5F0]">
                  {loading ? "—" : values[index]}
                </p>

                <h3 className="mt-1 text-[11px] font-semibold text-[#DCE9DF]">
                  {stat.label}
                </h3>

                <p className="mt-0.5 text-[9px] leading-4 text-[#91AA9C]">
                  {stat.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
