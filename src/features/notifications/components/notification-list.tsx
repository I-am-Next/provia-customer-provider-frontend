"use client";

import { Bell, Loader2 } from "lucide-react";

import type { Notification } from "@/api/types/notification";

import NotificationCard from "./notification-card";

interface NotificationListProps {
  notifications: Notification[];
  loading: boolean;
  onMarkAsRead: (notificationId: string) => Promise<void>;
  onNotificationClick: (notification: Notification) => Promise<void>;
}

export default function NotificationList({
  notifications,
  loading,
  onMarkAsRead,
  onNotificationClick,
}: NotificationListProps) {
  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-cyan-300" />
      </div>
    );
  }

  if (notifications.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#101827] px-6 py-14 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
          <Bell className="h-6 w-6 text-slate-500" />
        </div>

        <h2 className="text-sm font-semibold text-white">No notifications</h2>

        <p className="mt-2 text-sm text-slate-500">
          You&apos;re all caught up. New notifications will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationCard
          key={notification.id}
          notification={notification}
          onMarkAsRead={onMarkAsRead}
          onClick={onNotificationClick}
        />
      ))}
    </div>
  );
}
