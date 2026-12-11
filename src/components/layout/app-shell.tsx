"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { useAuthStore } from "@/store/auth/auth.store";
import { isProviderWorkspace } from "@/lib/auth/workspace-routing";

import { BottomNav } from "@/components/navigation/bottom-nav";
import { DesktopNav } from "@/components/navigation/desktop-nav";

type Props = {
  children: ReactNode;
};

export function AppShell({ children }: Props) {
  const pathname = usePathname();
  const activeWorkspace = useAuthStore((state) => state.user?.activeWorkspace);

  const isProvider = isProviderWorkspace(pathname, activeWorkspace);
  const isBookingCreationRoute = pathname === "/booking/new";

  if (isProvider) {
    return (
      <div className="min-h-screen w-full bg-[#020D0B]">
        <div
          className="
            relative isolate mx-auto flex min-h-screen w-full
            max-w-[430px] flex-col overflow-x-hidden
            border-x border-white/[0.06]
            bg-[#03141B] text-[var(--text-primary)]
            shadow-[0_0_80px_rgba(0,0,0,0.35)]
          "
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -top-36 left-1/2 h-[390px] w-[390px] -translate-x-1/2 rounded-full bg-[#00A875]/[0.105] blur-[135px]" />
            <div className="absolute top-[30%] -left-44 h-[340px] w-[340px] rounded-full bg-[#087A55]/[0.075] blur-[130px]" />
            <div className="absolute top-[58%] -right-44 h-[370px] w-[370px] rounded-full bg-[#008B68]/[0.065] blur-[140px]" />
            <div className="absolute -bottom-40 left-[38%] h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[#006B4A]/[0.08] blur-[145px]" />
          </div>

          <main className="relative min-w-0 flex-1 pb-[calc(128px+env(safe-area-inset-bottom))]">
            {children}
          </main>

          <BottomNav />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-[#020D0A] text-[var(--text-primary)]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-64 left-[38%] h-[540px] w-[540px] rounded-full bg-[#00E5A0]/[0.055] blur-[170px]" />
        <div className="absolute top-[34%] -left-72 h-[520px] w-[520px] rounded-full bg-[#008F62]/[0.045] blur-[170px]" />
        <div className="absolute bottom-[-260px] right-[-120px] h-[560px] w-[560px] rounded-full bg-[#00B981]/[0.04] blur-[180px]" />
      </div>

      <DesktopNav />

      <main
        className={`relative min-w-0 flex-1 ${
          isBookingCreationRoute
            ? "pb-0"
            : "pb-[calc(136px+env(safe-area-inset-bottom))] lg:pb-0"
        }`}
      >
        {children}
      </main>

      {!isBookingCreationRoute && <BottomNav />}
    </div>
  );
}
