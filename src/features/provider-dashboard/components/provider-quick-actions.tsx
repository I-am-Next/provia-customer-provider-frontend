"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  SlidersHorizontal,
  UserRound,
  Wallet,
} from "lucide-react";

const actions = [
  {
    title: "View jobs",
    description: "Manage your bookings",
    href: "/providers/jobs",
    icon: BriefcaseBusiness,
  },
  {
    title: "Earnings",
    description: "Track your income",
    href: "/providers/earnings",
    icon: Wallet,
  },
  {
    title: "Services",
    description: "Manage your services",
    href: "/providers/services",
    icon: SlidersHorizontal,
  },
  {
    title: "Profile",
    description: "Edit your information",
    href: "/providers/profile",
    icon: UserRound,
  },
];

export function ProviderQuickActions() {
  return (
    <section aria-label="Quick actions">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-semibold tracking-[-0.35px] text-[#EDF3ED]">
            Quick actions
          </h2>

          <p className="mt-1 text-[11px] text-[#91ADA0]">
            Everything you need, one tap away
          </p>
        </div>

        <span className="rounded-full border border-[#28533F] bg-[#103729] px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#A8CDB5]">
          Shortcuts
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group flex min-h-[105px] min-w-0 flex-col justify-between rounded-[19px] border border-[#1B4939] bg-[linear-gradient(145deg,#103629_0%,#0A2A20_100%)] p-3.5 transition hover:border-[#32634A] hover:bg-[#10382A] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA987] focus-visible:ring-offset-2 focus-visible:ring-offset-[#031A14]"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#285641] bg-[#153B2D] text-[#A6CBB1] transition group-hover:bg-[#1A4634]">
                  <Icon size={18} strokeWidth={1.8} />
                </span>

                <ArrowUpRight
                  size={15}
                  className="text-[#789B88] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B5D4BE]"
                />
              </div>

              <div className="mt-3 min-w-0">
                <h3 className="text-[12px] font-semibold text-[#EAF1EB]">
                  {action.title}
                </h3>

                <p className="mt-1 text-[10px] leading-4 text-[#91AA9C]">
                  {action.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
