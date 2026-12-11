"use client";

import { Bell, Check } from "lucide-react";

import type { MouseEvent } from "react";
import type { Notification } from "@/api/types/notification";

type NotificationCardProps = {
  notification: Notification;
  onMarkAsRead: (notificationId: string) => Promise<void>;
  onClick: (notification: Notification) => Promise<void>;
};

function formatNotificationTime(createdAt: string) {
  const date = new Date(createdAt);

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

export default function NotificationCard({
  notification,
  onMarkAsRead,
  onClick,
}: NotificationCardProps) {
  async function handleMarkAsRead(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();

    if (!notification.read) {
      await onMarkAsRead(notification.id);
    }
  }

  return (
    <article
      className={`overflow-hidden rounded-[18px] border transition ${
        notification.read
          ? "border-[#194436] bg-[#09271F]"
          : "border-[#285641] bg-[#0D3024]"
      }`}
    >
      <button
        type="button"
        onClick={() => void onClick(notification)}
        className="w-full p-3 text-left transition hover:bg-white/[0.02] active:bg-white/[0.04]"
      >
        <div className="flex items-start gap-2.5">
          <div
            className={`relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[11px] ${
              notification.read
                ? "bg-[#102F24] text-[#819F8D]"
                : "bg-[#153D2D] text-[#A6CBB1]"
            }`}
          >
            <Bell size={15} strokeWidth={1.8} />

            {!notification.read && (
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border-2 border-[#0D3024] bg-[#68C993]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h2 className="min-w-0 text-[12px] font-semibold leading-[1.4] text-[#E7F0E8]">
                {notification.title}
              </h2>

              <span className="shrink-0 pt-0.5 text-[9px] text-[#789587]">
                {formatNotificationTime(notification.createdAt)}
              </span>
            </div>

            <p className="mt-1 line-clamp-2 text-[11px] leading-[1.55] text-[#9DB5A6]">
              {notification.message}
            </p>

            <span className="mt-2 inline-flex rounded-full bg-[#153B2D] px-2 py-1 text-[8px] font-semibold uppercase tracking-[0.08em] text-[#A6CBB1]">
              {notification.notificationType.replaceAll("_", " ").toLowerCase()}
            </span>
          </div>
        </div>
      </button>

      {!notification.read && (
        <div className="flex justify-end border-t border-white/[0.055] px-3 py-2">
          <button
            type="button"
            onClick={(event) => void handleMarkAsRead(event)}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#A6CBB1] transition hover:text-[#D7E9DB]"
          >
            <Check size={12} />
            Mark as read
          </button>
        </div>
      )}
    </article>
  );
}
