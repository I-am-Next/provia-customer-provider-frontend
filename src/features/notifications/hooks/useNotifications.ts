import { useCallback, useEffect, useState } from "react";

import { notificationService } from "@/api/services/notification.service";
import type {
  Notification,
  NotificationCountResponse,
} from "@/api/types/notification";
import type { PageResponse } from "@/api/types/pagination";

export type NotificationFilter = "all" | "unread" | "read";

interface UseNotificationsOptions {
  page?: number;
  size?: number;
  filter?: NotificationFilter;
}

interface UseNotificationsResult {
  notifications: Notification[];
  unreadCount: number;

  page: number;
  size: number;
  totalPages: number;
  totalElements: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;

  loading: boolean;
  countLoading: boolean;
  error: string | null;

  refresh: () => Promise<void>;
  refreshCount: () => Promise<void>;

  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;

  setPage: (page: number) => void;
}

export function useNotifications(
  options: UseNotificationsOptions = {},
): UseNotificationsResult {
  const { page: initialPage = 0, size = 20, filter = "all" } = options;

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const [loading, setLoading] = useState(false);
  const [countLoading, setCountLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let response: PageResponse<Notification>;

      if (filter === "unread") {
        response = await notificationService.getUnreadNotifications(page, size);
      } else if (filter === "read") {
        response = await notificationService.getReadNotifications(page, size);
      } else {
        response = await notificationService.getNotifications(page, size);
      }

      setNotifications(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
    } catch (err) {
      console.error("Failed to load notifications:", err);
      setError("Failed to load notifications.");
    } finally {
      setLoading(false);
    }
  }, [page, size, filter]);

  const refreshCount = useCallback(async () => {
    try {
      setCountLoading(true);

      const response: NotificationCountResponse =
        await notificationService.getUnreadCount();

      setUnreadCount(response.unreadCount);
    } catch (err) {
      console.error("Failed to load notification count:", err);
    } finally {
      setCountLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    await Promise.all([loadNotifications(), refreshCount()]);
  }, [loadNotifications, refreshCount]);

  const markAsRead = useCallback(
    async (notificationId: string) => {
      const target = notifications.find(
        (notification) => notification.id === notificationId,
      );

      if (!target || target.read) {
        return;
      }

      await notificationService.markAsRead(notificationId);

      if (filter === "unread") {
        setNotifications((current) =>
          current.filter((notification) => notification.id !== notificationId),
        );
        setTotalElements((current) => Math.max(0, current - 1));
      } else {
        setNotifications((current) =>
          current.map((notification) =>
            notification.id === notificationId
              ? {
                  ...notification,
                  read: true,
                  readAt: new Date().toISOString(),
                }
              : notification,
          ),
        );
      }

      setUnreadCount((current) => Math.max(0, current - 1));
    },
    [filter, notifications],
  );

  const markAllAsRead = useCallback(async () => {
    if (unreadCount === 0) {
      return;
    }

    await notificationService.markAllAsRead();

    if (filter === "unread") {
      setNotifications([]);
      setTotalElements(0);
      setTotalPages(0);
      setPage(0);
    } else {
      setNotifications((current) =>
        current.map((notification) => ({
          ...notification,
          read: true,
          readAt: notification.readAt ?? new Date().toISOString(),
        })),
      );
    }

    setUnreadCount(0);
  }, [filter, unreadCount]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    notifications,
    unreadCount,

    page,
    size,
    totalPages,
    totalElements,

    hasNextPage: page < totalPages - 1,
    hasPreviousPage: page > 0,

    loading,
    countLoading,
    error,

    refresh,
    refreshCount,

    markAsRead,
    markAllAsRead,

    setPage,
  };
}
