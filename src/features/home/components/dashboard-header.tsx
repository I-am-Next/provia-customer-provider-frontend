"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, MapPin, ChevronDown, ArrowLeftRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/auth/auth.store";
import { NotificationPanel } from "@/features/notifications/components/notification-panel";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { useCurrentUser } from "@/features/home/hooks/use-current-user";
import { LocationPicker } from "@/features/location/components/location-picker";

function hasPreferredLocation(
  user:
    | {
        country: string | null;
        state: string | null;
        city: string | null;
        area: string | null;
      }
    | undefined,
): boolean {
  return Boolean(
    user?.country?.trim() &&
    user?.state?.trim() &&
    user?.city?.trim() &&
    user?.area?.trim(),
  );
}

export function DashboardHeader() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [locationPickerOpen, setLocationPickerOpen] = useState(false);

  const notificationContainerRef = useRef<HTMLDivElement>(null);
  const initialLocationPrompted = useRef(false);

  const { data: user, isLoading: userLoading } = useCurrentUser();

  const { notifications, unreadCount, loading, markAsRead, markAllAsRead } =
    useNotifications();

  const router = useRouter();

  const authUser = useAuthStore((state) => state.user);
  const setActiveWorkspace = useAuthStore((state) => state.setActiveWorkspace);

  const hasProviderAccess = authUser?.roles.includes("PROVIDER") ?? false;

  useEffect(() => {
    if (userLoading || !user || initialLocationPrompted.current) return;

    if (!hasPreferredLocation(user)) {
      initialLocationPrompted.current = true;
      setLocationPickerOpen(true);
    }
  }, [user, userLoading]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        notificationContainerRef.current &&
        !notificationContainerRef.current.contains(event.target as Node)
      ) {
        setNotificationsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const firstName = user?.firstName?.trim();

  const greeting = userLoading
    ? "Welcome back"
    : firstName
      ? `Welcome back, ${firstName}`
      : "Welcome back";

  const savedLocation = [user?.area, user?.city, user?.state]
    .filter((value): value is string => Boolean(value?.trim()))
    .join(", ");

  function switchToProvider() {
    if (!hasProviderAccess) return;

    setActiveWorkspace("PROVIDER");
    router.push("/providers/dashboard");
  }

  return (
    <header className="relative w-full font-[var(--font-outfit)]">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/home"
          aria-label="Provia home"
          className="relative block h-[40px] w-[124px] shrink-0 lg:hidden"
        >
          <Image
            src="/images/branding/provia%20logo.png"
            alt="Provia"
            fill
            priority
            sizes="124px"
            className="object-contain object-left"
          />
        </Link>

        <div
          ref={notificationContainerRef}
          className="relative ml-auto flex shrink-0 items-center gap-2"
        >
          {hasProviderAccess && (
            <button
              type="button"
              onClick={switchToProvider}
              className="
                inline-flex min-h-9 items-center gap-2
                rounded-xl border border-[#00E5A0]/45
                bg-transparent px-3
                text-[11px] font-semibold text-[#8BFFD5]
                transition-colors
                hover:border-[#39FFC0] hover:bg-[#00E5A0]/[0.06]
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-[#39FFC0]
              "
            >
              <ArrowLeftRight size={14} />
              <span>Provider workspace</span>
            </button>
          )}

          <button
            type="button"
            aria-label={
              unreadCount > 0
                ? `${unreadCount} unread notifications`
                : "Open notifications"
            }
            aria-haspopup="dialog"
            aria-expanded={notificationsOpen}
            onClick={() => setNotificationsOpen((current) => !current)}
            className="
              provia-icon-button relative h-10 w-10 rounded-full
              border-[#00E5A0]/40 text-[#C8F8DE]
            "
          >
            <Bell size={19} strokeWidth={1.8} />

            {unreadCount > 0 && (
              <span
                className="
                  absolute -right-1 -top-1
                  flex h-[17px] min-w-[17px] items-center justify-center
                  rounded-full border border-[#020D0A]
                  bg-[#00E5A0] px-1
                  text-[9px] font-extrabold text-[#02140D]
                "
              >
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          {notificationsOpen && (
            <NotificationPanel
              notifications={notifications}
              unreadCount={unreadCount}
              loading={loading}
              onMarkAsRead={markAsRead}
              onMarkAllAsRead={markAllAsRead}
              onClose={() => setNotificationsOpen(false)}
            />
          )}
        </div>
      </div>

      <div className="mt-5 flex min-w-0 flex-col gap-4 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-[#39FFC0] sm:text-[11px]">
            {greeting} <span aria-hidden="true">👋</span>
          </p>

          <h1 className="mt-2 max-w-[760px] text-[25px] font-bold leading-[1.13] tracking-[-0.8px] text-[#F4FFF8] sm:text-[30px] lg:text-[38px] xl:text-[42px]">
            Find trusted <span className="text-[#00E5A0]">professionals.</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setLocationPickerOpen(true)}
          aria-label="Change preferred service location"
          aria-haspopup="dialog"
          aria-expanded={locationPickerOpen}
          className="
            flex min-h-10 max-w-full shrink items-center gap-2.5
            rounded-xl border border-[#087A55]/70
            bg-transparent px-3.5 py-2.5
            text-left text-xs font-medium text-[#C6E6D4]
            transition-colors
            hover:border-[#00E5A0]/70 hover:bg-[#00E5A0]/[0.045]
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-[#39FFC0]
            sm:max-w-[340px]
          "
        >
          <MapPin className="h-4 w-4 shrink-0 text-[#39FFC0]" />

          <span className="min-w-0 flex-1 truncate">
            {userLoading
              ? "Loading location..."
              : savedLocation || "Set your location"}
          </span>

          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#8BFFD5]" />
        </button>
      </div>

      <LocationPicker
        open={locationPickerOpen}
        onOpenChange={setLocationPickerOpen}
        user={user}
      />
    </header>
  );
}
