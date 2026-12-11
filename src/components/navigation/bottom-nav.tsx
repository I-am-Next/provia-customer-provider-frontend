"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BriefcaseBusiness,
  CalendarDays,
  House,
  MessageCircle,
  Search,
  User,
  Wallet,
  type LucideIcon,
} from "lucide-react";

import { useAuthStore } from "@/store/auth/auth.store";
import { isProviderWorkspace } from "@/lib/auth/workspace-routing";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  disabled?: boolean;
};

const customerItems: NavItem[] = [
  { href: "/home", label: "Home", icon: House },
  { href: "/search", label: "Search", icon: Search },
  { href: "/customer/bookings", label: "Bookings", icon: CalendarDays },
  {
    href: "/messages",
    label: "Messages",
    icon: MessageCircle,
    disabled: true,
  },
  { href: "/profile", label: "Profile", icon: User },
];

const providerItems: NavItem[] = [
  { href: "/providers/dashboard", label: "Home", icon: House },
  { href: "/providers/jobs", label: "Jobs", icon: BriefcaseBusiness },
  { href: "/providers/earnings", label: "Earnings", icon: Wallet },
  {
    href: "/providers/messages",
    label: "Messages",
    icon: MessageCircle,
    disabled: true,
  },
  { href: "/providers/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();
  const activeWorkspace = useAuthStore((state) => state.user?.activeWorkspace);

  const isProvider = isProviderWorkspace(pathname, activeWorkspace);
  const items = isProvider ? providerItems : customerItems;

  if (pathname === "/providers/onboarding" || pathname.startsWith("/auth/")) {
    return null;
  }

  return (
    <div
      className={`
        fixed bottom-0 z-50
        px-3 pb-[max(env(safe-area-inset-bottom),12px)]
        ${
          isProvider
            ? "left-1/2 w-full max-w-[430px] -translate-x-1/2"
            : "inset-x-0 w-full lg:hidden"
        }
      `}
    >
      <nav
        aria-label="Main navigation"
        className={`
          relative overflow-hidden rounded-[24px]
          border px-2 pb-1.5 pt-2
          backdrop-blur-2xl
          ${
            isProvider
              ? "border-[#285943]/70 bg-[rgba(6,29,22,0.96)] shadow-[0_-8px_35px_rgba(0,0,0,0.3)]"
              : "border-[#087A55]/55 bg-[rgba(2,13,10,0.96)] shadow-[0_-8px_35px_rgba(0,0,0,0.42)]"
          }
        `}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-5 top-0 h-px ${
            isProvider ? "bg-[#47765B]/40" : "bg-[#00E5A0]/35"
          }`}
        />

        <div className="relative flex items-center justify-between">
          {items.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            const Icon = item.icon;

            if (item.disabled) {
              return (
                <div
                  key={item.href}
                  aria-disabled="true"
                  title={`${item.label} is not available yet`}
                  className={`flex flex-1 flex-col items-center justify-center gap-0.5 py-1 ${
                    isProvider ? "text-[#617D70]/60" : "text-[#557969]/65"
                  }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center">
                    <Icon className="h-[21px] w-[21px]" strokeWidth={1.8} />
                  </div>
                  <span className="text-[10px] font-medium">{item.label}</span>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="group flex flex-1 flex-col items-center justify-center gap-0.5 py-1"
              >
                <div
                  className={`
                    flex h-10 w-10 items-center justify-center
                    rounded-[13px] border bg-transparent
                    transition-all duration-200
                    ${
                      isProvider
                        ? active
                          ? "border-[#00D995]/25 bg-[#00D995]/15 text-[#42EFB1] shadow-[0_0_18px_rgba(0,217,149,0.12)]"
                          : "border-transparent text-[#BFD2C8] group-active:bg-white/10"
                        : active
                          ? "border-[#00E5A0]/65 text-[#39FFC0] shadow-[0_0_15px_rgba(0,229,160,0.12)]"
                          : "border-transparent text-[#A8C8B7] group-hover:border-[#00E5A0]/25 group-hover:text-[#F4FFF8]"
                    }
                  `}
                >
                  <Icon
                    className="h-[21px] w-[21px]"
                    strokeWidth={active ? 2.4 : 1.8}
                  />
                </div>

                <span
                  className={`
                    text-[10px] transition-colors
                    ${
                      active
                        ? isProvider
                          ? "font-bold text-[#42EFB1]"
                          : "font-bold text-[#39FFC0]"
                        : isProvider
                          ? "font-medium text-[#BFD2C8]"
                          : "font-medium text-[#A8C8B7]"
                    }
                  `}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {!isProvider && (
          <div
            aria-hidden="true"
            className="relative mx-auto mt-1.5 h-1 w-28 rounded-full bg-[#6A9E84]/65"
          />
        )}

        {isProvider && (
          <div
            aria-hidden="true"
            className="relative mx-auto mt-1.5 h-1 w-28 rounded-full bg-white/85"
          />
        )}
      </nav>
    </div>
  );
}
