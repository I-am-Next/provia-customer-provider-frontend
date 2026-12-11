"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import {
  ArrowLeftRight,
  CalendarDays,
  House,
  Search,
  UserRound,
} from "lucide-react";

import { useAuthStore } from "@/store/auth/auth.store";

const navigationItems = [
  {
    href: "/home",
    label: "Home",
    icon: House,
  },
  {
    href: "/search",
    label: "Find professionals",
    icon: Search,
  },
  {
    href: "/customer/bookings",
    label: "My bookings",
    icon: CalendarDays,
  },
  {
    href: "/profile",
    label: "Profile",
    icon: UserRound,
  },
];

export function DesktopNav() {
  const pathname = usePathname();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const setActiveWorkspace = useAuthStore((state) => state.setActiveWorkspace);

  if (pathname.startsWith("/providers/") || pathname === "/providers") {
    return null;
  }

  const hasProviderAccess = user?.roles.includes("PROVIDER") ?? false;

  const initials = [user?.firstName?.[0], user?.lastName?.[0]]
    .filter(Boolean)
    .join("")
    .toUpperCase();

  function switchToProvider() {
    if (!hasProviderAccess) return;

    setActiveWorkspace("PROVIDER");
    router.push("/providers/dashboard");
  }

  return (
    <header className="sticky top-0 z-40 hidden w-full border-b border-[#174B36]/70 bg-[#020D0A]/90 backdrop-blur-2xl lg:block">
      <div className="mx-auto flex h-[82px] w-full max-w-[1680px] items-center justify-between gap-8 px-8 xl:px-14 2xl:px-16">
        <Link
          href="/home"
          aria-label="Provia home"
          className="relative block h-[44px] w-[138px] shrink-0"
        >
          <Image
            src="/images/branding/provia%20logo.png"
            alt="Provia"
            fill
            priority
            sizes="138px"
            className="object-contain object-left"
          />
        </Link>

        <nav
          aria-label="Customer navigation"
          className="flex min-w-0 flex-1 items-center justify-center gap-2"
        >
          {navigationItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`
                  inline-flex min-h-11 items-center gap-2
                  rounded-xl border px-4 py-2.5
                  text-[13px] font-semibold
                  transition-all duration-200
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-[#39FFC0] focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#020D0A]
                  ${
                    active
                      ? "border-[#00E5A0]/65 bg-transparent text-[#39FFC0] shadow-[0_0_16px_rgba(0,229,160,0.09)]"
                      : "border-transparent bg-transparent text-[#B7D4C4] hover:border-[#00E5A0]/35 hover:bg-transparent hover:text-[#F4FFF8]"
                  }
                `}
              >
                <Icon className="h-[17px] w-[17px]" strokeWidth={1.9} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {hasProviderAccess && (
            <button
              type="button"
              onClick={switchToProvider}
              className="
                inline-flex min-h-10 items-center gap-2
                rounded-xl border border-[#00E5A0]/45
                bg-transparent px-3.5
                text-[12px] font-semibold text-[#8BFFD5]
                transition-all duration-200
                hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.06]
                hover:text-[#E2FFF2]
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-[#39FFC0]
              "
            >
              <ArrowLeftRight className="h-4 w-4" />
              Provider workspace
            </button>
          )}

          <Link
            href="/profile"
            aria-label="Open your profile"
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full border border-[#00E5A0]/45
              bg-transparent text-sm font-bold text-[#C8F8DE]
              transition-all duration-200
              hover:border-[#39FFC0] hover:text-white
              hover:shadow-[0_0_15px_rgba(0,229,160,0.12)]
            "
          >
            {initials || <UserRound className="h-5 w-5" />}
          </Link>
        </div>
      </div>
    </header>
  );
}
