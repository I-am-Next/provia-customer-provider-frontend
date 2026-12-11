"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight, Bell } from "lucide-react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/auth/auth.store";
import { useNotifications } from "@/features/notifications/hooks/useNotifications";
import { NotificationPanel } from "@/features/notifications/components/notification-panel";
import { useProviderProfile } from "@/features/provider-profile/hooks/use-provider-profile";
import { mediaService } from "@/api/services/media.service";

function ProviderAvatar({
  photoUrl,
  initials,
  fullName,
}: {
  photoUrl: string | null;
  initials: string;
  fullName: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Link
      href="/providers/profile"
      aria-label="Your profile"
      className="flex h-[43px] w-[43px] shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#287A57] bg-[#123B30] text-[12px] font-bold text-white transition hover:border-[#63B78A]"
    >
      {photoUrl && !imageFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl}
          alt={`${fullName || "Provider"} profile`}
          onError={() => setImageFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        initials
      )}
    </Link>
  );
}

export function ProviderTopBar() {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const setActiveWorkspace = useAuthStore((state) => state.setActiveWorkspace);

  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const { notifications, unreadCount, loading, markAsRead, markAllAsRead } =
    useNotifications();

  const { data: providerData } = useProviderProfile();

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  const initials = fullName
    ? fullName
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "P";

  const profilePhotoMediaId =
    providerData?.profile?.profilePhotoMediaId ??
    providerData?.profile?.businessLogoMediaId ??
    null;

  const photoUrl = profilePhotoMediaId
    ? mediaService.getMediaContentUrl(profilePhotoMediaId)
    : null;

  const closeNotifications = useCallback(() => {
    setNotificationsOpen(false);
  }, []);

  function switchToCustomer() {
    if (!user?.roles.includes("USER")) {
      return;
    }

    setActiveWorkspace("CUSTOMER");
    router.push("/home");
  }

  return (
    <>
      <div className="relative z-20 flex h-[52px] items-center justify-between">
        <Link
          href="/providers/dashboard"
          aria-label="Provia provider home"
          className="relative block h-[42px] w-[132px]"
        >
          <Image
            src="/images/branding/provia%20logo.png"
            alt="Provia"
            fill
            priority
            sizes="132px"
            className="object-contain object-left"
          />
        </Link>

        <div className="flex items-center gap-2">
          {user?.roles.includes("USER") && (
            <button
              type="button"
              onClick={switchToCustomer}
              aria-label="Switch to customer workspace"
              title="Switch to customer"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#39785A]/60 bg-[#10382B] px-3 text-[10px] font-semibold text-[#BDE8CC] transition hover:border-[#63B78A] hover:bg-[#164735] active:scale-[0.97]"
            >
              <ArrowLeftRight size={14} />
              <span>Customer</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setNotificationsOpen(true)}
            aria-label={
              unreadCount > 0
                ? `${unreadCount} unread notifications`
                : "Open notifications"
            }
            aria-haspopup="dialog"
            aria-expanded={notificationsOpen}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-white transition hover:bg-white/[0.06]"
          >
            <Bell size={22} strokeWidth={1.8} />

            {unreadCount > 0 && (
              <span className="absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#79C99A] px-1 text-[9px] font-extrabold text-[#03251A] ring-2 ring-[#061B16]">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </button>

          <ProviderAvatar
            photoUrl={photoUrl}
            initials={initials}
            fullName={fullName}
          />
        </div>
      </div>

      {notificationsOpen && (
        <NotificationPanel
          notifications={notifications}
          unreadCount={unreadCount}
          loading={loading}
          onMarkAsRead={markAsRead}
          onMarkAllAsRead={markAllAsRead}
          onClose={closeNotifications}
          isProvider
        />
      )}
    </>
  );
}
