import { apiClient } from "@/api/axios/client";
import type {
  Notification,
  NotificationCountResponse,
  NotificationType,
} from "@/api/types/notification";
import type { PageResponse } from "@/api/types/pagination";

export const notificationService = {
  // ==========================
  // Queries
  // ==========================

  async getNotifications(
    page = 0,
    size = 20,
  ): Promise<PageResponse<Notification>> {
    const response = await apiClient.get("/notifications", {
      params: {
        page,
        size,
      },
    });

    return response.data.data;
  },

  async getUnreadNotifications(
    page = 0,
    size = 20,
  ): Promise<PageResponse<Notification>> {
    const response = await apiClient.get("/notifications/unread", {
      params: {
        page,
        size,
      },
    });

    return response.data.data;
  },

  async getReadNotifications(
    page = 0,
    size = 20,
  ): Promise<PageResponse<Notification>> {
    const response = await apiClient.get("/notifications/read", {
      params: {
        page,
        size,
      },
    });

    return response.data.data;
  },

  async getNotificationsByType(
    type: NotificationType,
    page = 0,
    size = 20,
  ): Promise<PageResponse<Notification>> {
    const response = await apiClient.get(`/notifications/type/${type}`, {
      params: {
        page,
        size,
      },
    });

    return response.data.data;
  },

  async getUnreadCount(): Promise<NotificationCountResponse> {
    const response = await apiClient.get("/notifications/count");

    return response.data.data;
  },

  // ==========================
  // Actions
  // ==========================

  async markAsRead(notificationId: string): Promise<void> {
    await apiClient.patch(`/notifications/${notificationId}/read`);
  },

  async markAllAsRead(): Promise<void> {
    await apiClient.patch("/notifications/read-all");
  },
};
