"use client";

import { Bell, CheckCheck, RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import type { Notification } from "@/api/types/notification";

import { useAuthStore } from "@/store/auth/auth.store";

import NotificationFilters, {
  type NotificationFilter,
} from "./components/notification-filters";

import NotificationList from "./components/notification-list";
import NotificationPagination from "./components/notification-pagination";

import { useNotifications } from "./hooks/useNotifications";

function isSafeWorkspaceActionUrl(
  actionUrl: string | null,
  isProvider: boolean,
): actionUrl is string {
  if (!actionUrl || !actionUrl.startsWith("/") || actionUrl.startsWith("//")) {
    return false;
  }

  if (isProvider && actionUrl.startsWith("/customer/")) {
    return false;
  }

  if (!isProvider && actionUrl.startsWith("/provider/")) {
    return false;
  }

  return true;
}

export default function Notifications() {
  const router = useRouter();

  const activeWorkspace = useAuthStore((state) => state.user?.activeWorkspace);

  const isProvider = activeWorkspace === "PROVIDER";

  const [filter, setFilter] = useState<NotificationFilter>("all");

  const {
    notifications,
    unreadCount,
    loading,
    error,
    page,
    totalPages,
    totalElements,
    hasNextPage,
    hasPreviousPage,
    markAsRead,
    markAllAsRead,
    refresh,
    setPage,
  } = useNotifications({ filter });

  function handleFilterChange(nextFilter: NotificationFilter) {
    setFilter(nextFilter);
    setPage(0);
  }

  async function handleNotificationClick(notification: Notification) {
    if (!notification.read) {
      await markAsRead(notification.id);
    }

    if (isSafeWorkspaceActionUrl(notification.actionUrl, isProvider)) {
      router.push(notification.actionUrl);
      return;
    }

    if (notification.bookingId) {
      const bookingRoute = isProvider ? "/provider/jobs" : "/customer/bookings";

      router.push(
        `${bookingRoute}?bookingId=${encodeURIComponent(
          notification.bookingId,
        )}`,
      );

      return;
    }

    if (notification.notificationType === "CHAT_MESSAGE") {
      router.push(isProvider ? "/provider/dashboard" : "/messages");

      return;
    }

    if (
      notification.notificationType === "SYSTEM" ||
      notification.notificationType === "ADMIN"
    ) {
      router.push(isProvider ? "/provider/dashboard" : "/home");
    }
  }

  return (
    <main className="bg-[#071421] px-5 pb-8 pt-8">
      <div className="mx-auto max-w-md space-y-5">
        <section className="rounded-[30px] border border-white/[0.06] bg-[#101b2a] px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-400/10">
                <Bell className="h-5 w-5 text-emerald-400" />
              </div>

              <div className="min-w-0">
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Notifications
                </h1>

                <p className="mt-0.5 text-xs text-slate-500">
                  {isProvider
                    ? "Updates about your provider activity."
                    : "Stay up to date with your activity."}
                </p>
              </div>
            </div>

            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void markAllAsRead()}
                className="flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/10 bg-emerald-400/10 px-3 py-2 text-[11px] font-semibold text-emerald-400 transition hover:bg-emerald-400/15 active:scale-[0.98]"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Read all
              </button>
            )}
          </div>
        </section>

        <NotificationFilters
          value={filter}
          onChange={handleFilterChange}
          unreadCount={unreadCount}
        />

        {unreadCount > 0 && filter === "all" && (
          <section className="rounded-[24px] border border-emerald-400/10 bg-emerald-400/[0.035] px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-200">
                  You have unread notifications
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Tap a notification to view its related activity.
                </p>
              </div>

              <div className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-emerald-400 px-2 text-xs font-bold text-[#071421]">
                {unreadCount > 99 ? "99+" : unreadCount}
              </div>
            </div>
          </section>
        )}

        {error && (
          <section className="rounded-[24px] border border-red-400/10 bg-red-400/[0.04] px-5 py-4">
            <p className="text-sm font-medium text-red-300">
              Something went wrong
            </p>

            <p className="mt-1 text-xs text-red-300/70">{error}</p>

            <button
              type="button"
              onClick={() => void refresh()}
              disabled={loading}
              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 transition hover:text-emerald-300 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Try again
            </button>
          </section>
        )}

        <section>
          <NotificationList
            notifications={notifications}
            loading={loading}
            onMarkAsRead={markAsRead}
            onNotificationClick={handleNotificationClick}
          />
        </section>

        <NotificationPagination
          page={page}
          totalPages={totalPages}
          totalElements={totalElements}
          hasNextPage={hasNextPage}
          hasPreviousPage={hasPreviousPage}
          onPageChange={setPage}
        />
      </div>
    </main>
  );
}
