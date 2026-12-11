"use client";

import { useEffect, useState } from "react";
import { Bell, CheckCheck, ChevronRight, X } from "lucide-react";
import { useRouter } from "next/navigation";

import type { Notification, NotificationType } from "@/api/types/notification";

type NotificationPanelProps = {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  onMarkAsRead: (notificationId: string) => Promise<void>;
  onMarkAllAsRead: () => Promise<void>;
  onClose: () => void;
  isProvider?: boolean;
};

type Filter = "all" | "unread" | "read";

function formatTime(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const difference = Math.max(0, Date.now() - date.getTime());
  const minutes = Math.floor(difference / 60_000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
  }).format(date);
}

function isBookingNotification(type: NotificationType) {
  return [
    "BOOKING_CREATED",
    "BOOKING_ACCEPTED",
    "BOOKING_REJECTED",
    "BOOKING_CANCELLED",
    "QUOTE_RECEIVED",
    "QUOTE_ACCEPTED",
    "QUOTE_REJECTED",
    "PAYMENT_PENDING",
    "PAYMENT_COMPLETED",
    "PAYMENT_FAILED",
    "ESCROW_CREATED",
    "MATERIALS_RELEASED",
    "LABOUR_RELEASED",
    "ESCROW_REFUNDED",
    "WORK_STARTED",
    "WORK_COMPLETED",
    "CUSTOMER_CONFIRMED_COMPLETION",
  ].includes(type);
}

function getDestination(
  notification: Notification,
  isProvider: boolean,
): string | null {
  const actionUrl = notification.actionUrl;

  if (
    actionUrl &&
    actionUrl.startsWith("/") &&
    !actionUrl.startsWith("//") &&
    !(isProvider && actionUrl.startsWith("/customer/")) &&
    !(!isProvider && actionUrl.startsWith("/providers/"))
  ) {
    return actionUrl;
  }

  if (
    notification.bookingId &&
    isBookingNotification(notification.notificationType)
  ) {
    const base = isProvider ? "/providers/jobs" : "/customer/bookings";

    return `${base}?bookingId=${encodeURIComponent(notification.bookingId)}`;
  }

  if (notification.notificationType === "CHAT_MESSAGE") {
    return isProvider ? "/providers/dashboard" : "/messages";
  }

  if (
    notification.notificationType === "SYSTEM" ||
    notification.notificationType === "ADMIN"
  ) {
    return isProvider ? "/providers/dashboard" : "/home";
  }

  return null;
}

export function NotificationPanel({
  notifications,
  unreadCount,
  loading,
  onMarkAsRead,
  onMarkAllAsRead,
  onClose,
  isProvider = false,
}: NotificationPanelProps) {
  const router = useRouter();

  const [filter, setFilter] = useState<Filter>("all");
  const [markingAll, setMarkingAll] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "unread") return !notification.read;
    if (filter === "read") return notification.read;
    return true;
  });

  async function handleNotificationClick(notification: Notification) {
    if (!notification.read) {
      await onMarkAsRead(notification.id);
    }

    onClose();

    const destination = getDestination(notification, isProvider);

    if (destination) {
      router.push(destination);
    }
  }

  async function handleMarkAllAsRead() {
    if (markingAll || unreadCount === 0) return;

    setMarkingAll(true);

    try {
      await onMarkAllAsRead();
    } finally {
      setMarkingAll(false);
    }
  }

  return (
    <div
      className="
        fixed inset-0 left-1/2 z-[100]
        w-full max-w-[430px]
        -translate-x-1/2
      "
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close notifications"
        onClick={onClose}
        className="
          absolute inset-0 h-full w-full
          cursor-default
          bg-[#010B08]/75
          backdrop-blur-[3px]
        "
      />

      {/* Notification drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="notification-panel-title"
        className="
          absolute inset-x-0 top-0
          bottom-[144px]
          flex w-full flex-col
          overflow-hidden
          border-x border-[#1B4939]
          bg-[#031A14]
          shadow-[0_0_40px_rgba(0,0,0,0.35)]
        "
      >
        {/* Header */}
        <header
          className="
            shrink-0
            border-b border-white/[0.07]
            bg-[#031A14]
            px-4 pb-4
            pt-[max(env(safe-area-inset-top),18px)]
          "
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div
                className="
                  flex h-10 w-10 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-[#285641]
                  bg-[#153B2D]
                  text-[#A6CBB1]
                "
              >
                <Bell size={18} />
              </div>

              <div className="min-w-0">
                <h2
                  id="notification-panel-title"
                  className="text-[16px] font-semibold text-[#EDF3ED]"
                >
                  Notifications
                </h2>

                <p className="mt-0.5 text-[11px] text-[#91ADA0]">
                  {unreadCount > 0
                    ? `${unreadCount} unread updates`
                    : "You're all caught up"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close notifications"
              className="
                flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-xl
                border border-[#244A3B]
                bg-[#0B2A20]
                text-[#A9C5B3]
                transition hover:bg-[#153B2D]
              "
            >
              <X size={18} />
            </button>
          </div>

          {/* Filters */}
          <div className="mt-4 flex items-center justify-between gap-2">
            <div
              className="
                flex items-center gap-1
                rounded-xl
                border border-[#1B4939]
                bg-[#09271F] p-1
              "
            >
              {(["all", "unread", "read"] as Filter[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={`
                      h-8 rounded-lg px-3
                      text-[11px] font-medium
                      capitalize transition
                      ${
                        filter === item
                          ? "border border-[#376B52] bg-[#153D2E] text-[#E0EEE3]"
                          : "text-[#91AA9C] hover:text-[#DCE9DF]"
                      }
                    `}
                >
                  {item}

                  {item === "unread" && unreadCount > 0 && (
                    <span className="ml-1.5 text-[9px] text-[#A8CDB5]">
                      {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void handleMarkAllAsRead()}
                disabled={markingAll}
                className="
                  inline-flex shrink-0
                  items-center gap-1
                  text-[10px] font-semibold
                  text-[#A6CBB1]
                  transition hover:text-[#D7E9DB]
                  disabled:opacity-50
                "
              >
                <CheckCheck size={13} />
                {markingAll ? "Updating..." : "Read all"}
              </button>
            )}
          </div>
        </header>

        {/* Independently scrollable notification list */}
        <div
          className="
            min-h-0 flex-1
            overflow-y-auto
            overscroll-contain
            px-3 py-3
            scrollbar-thin
            scrollbar-thumb-[#285641]
          "
        >
          {loading ? (
            <div className="flex min-h-48 items-center justify-center">
              <div
                className="
                  h-6 w-6 animate-spin
                  rounded-full border-2
                  border-[#315F47]
                  border-t-[#8CC6A0]
                "
              />
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center text-center">
              <div
                className="
                  flex h-12 w-12 items-center justify-center
                  rounded-2xl
                  bg-[#103729]
                  text-[#91B99E]
                "
              >
                <Bell size={20} />
              </div>

              <p className="mt-3 text-[13px] font-semibold text-[#E7F0E8]">
                {filter === "unread"
                  ? "No unread notifications"
                  : filter === "read"
                    ? "No read notifications"
                    : "You're all caught up"}
              </p>

              <p className="mt-1 max-w-[230px] text-[11px] leading-5 text-[#829F90]">
                New activity and updates will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredNotifications.map((notification) => (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => void handleNotificationClick(notification)}
                  className={`
                    w-full rounded-[16px]
                    border px-3 py-2.5
                    text-left transition
                    ${
                      notification.read
                        ? "border-[#194436] bg-[#09271F] hover:border-[#2A5B43]"
                        : "border-[#285641] bg-[#0D3024] hover:border-[#397253]"
                    }
                  `}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className="
                        relative mt-0.5
                        flex h-8 w-8 shrink-0
                        items-center justify-center
                        rounded-[11px]
                        bg-[#153B2D]
                        text-[#A6CBB1]
                      "
                    >
                      <Bell size={15} />

                      {!notification.read && (
                        <span
                          className="
                            absolute -right-0.5 -top-0.5
                            h-2 w-2 rounded-full
                            border-2 border-[#0D3024]
                            bg-[#68C993]
                          "
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="min-w-0 text-[12px] font-semibold leading-[1.4] text-[#E7F0E8]">
                          {notification.title}
                        </p>

                        <span className="shrink-0 pt-0.5 text-[9px] text-[#789587]">
                          {formatTime(notification.createdAt)}
                        </span>
                      </div>

                      <p className="mt-1 line-clamp-2 text-[11px] leading-[1.5] text-[#9DB5A6]">
                        {notification.message}
                      </p>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span
                          className="
                            rounded-full
                            bg-[#153B2D]
                            px-2 py-1
                            text-[8px] font-semibold
                            uppercase tracking-[0.08em]
                            text-[#A6CBB1]
                          "
                        >
                          {notification.notificationType
                            .replaceAll("_", " ")
                            .toLowerCase()}
                        </span>

                        <ChevronRight
                          size={14}
                          className="shrink-0 text-[#789889]"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer
          className="
            shrink-0
            border-t border-white/[0.07]
            bg-[#041D16]
            px-4 py-3
          "
        >
          <button
            type="button"
            onClick={() => {
              onClose();

              router.push(
                isProvider ? "/providers/notifications" : "/notifications",
              );
            }}
            className="
              flex h-10 w-full
              items-center justify-center
              rounded-xl
              border border-[#285641]
              bg-[#0C3024]
              text-[11px] font-semibold
              text-[#B6D2BE]
              transition hover:bg-[#153D2E]
            "
          >
            View all notifications
          </button>
        </footer>
      </aside>
    </div>
  );
}
