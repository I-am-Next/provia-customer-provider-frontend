"use client";

import Link from "next/link";
import { Bell, TrendingUp } from "lucide-react";

import { useNotifications } from "@/features/notifications/hooks/useNotifications";

export function ProviderEarningsHeader() {
  const { unreadCount } = useNotifications();

  return (
    <header className="mb-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#83B99D]">
            Provider account
          </p>
        </div>

        <Link
          href="/providers/notifications"
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-[#19483A] bg-[#0D2B22] text-[#B5CFC0] transition hover:bg-[#12382B]"
        >
          <Bell size={19} strokeWidth={1.8} />

          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-[#031A14] bg-[#75C49B] px-1 text-[9px] font-bold text-[#062219]">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </Link>
      </div>

      <div className="mt-5 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-bold leading-none tracking-[-0.05em] text-[#F0F5F0]">
            Earnings
          </h1>

          <p className="mt-2 max-w-[280px] text-[13px] leading-5 text-[#91ADA0]">
            Your wallet, income and withdrawal activity.
          </p>
        </div>

        <div className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#1A4A3A] bg-[#0D3025] text-[#9CC8AD]">
          <TrendingUp size={19} strokeWidth={1.8} />
        </div>
      </div>
    </header>
  );
}
