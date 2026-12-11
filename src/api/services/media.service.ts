import { apiClient } from "@/api/axios/client";

import type {
  MediaApiResponse,
  MediaFileResponse,
  MediaGallery,
} from "@/api/types/media";

export const mediaService = {
  async getPublicPortfolioByOwnerId(
    ownerId: string,
    page = 0,
    size = 24,
  ): Promise<MediaGallery> {
    const response = await apiClient.get<MediaApiResponse<MediaGallery>>(
      `/media/public/owners/${ownerId}/portfolio`,
      {
        params: { page, size },
      },
    );

    return response.data.data;
  },

  async uploadBookingAttachment(file: File): Promise<MediaFileResponse> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<MediaApiResponse<MediaFileResponse>>(
      "/media/booking-attachments",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );

    return response.data.data;
  },

  async uploadProfilePhoto(file: File): Promise<MediaFileResponse> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<MediaApiResponse<MediaFileResponse>>(
      "/media/profile-photo",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );

    return response.data.data;
  },

  async uploadPrivateDocument(file: File): Promise<MediaFileResponse> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await apiClient.post<MediaApiResponse<MediaFileResponse>>(
      "/media/document",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );

    return response.data.data;
  },

  async getPrivateMediaContent(mediaId: string): Promise<Blob> {
    const response = await apiClient.get<Blob>(
      `/media/${encodeURIComponent(mediaId)}/content`,
      { responseType: "blob" },
    );

    return response.data;
  },

  getBookingAttachmentContentUrl(mediaId: string, bookingId: string): string {
    const baseURL = (apiClient.defaults.baseURL ?? "").replace(/\/$/, "");

    return (
      `${baseURL}/media/${encodeURIComponent(mediaId)}` +
      `/bookings/${encodeURIComponent(bookingId)}/content`
    );
  },

  getMediaContentUrl(mediaId: string): string {
    const baseURL = (apiClient.defaults.baseURL ?? "").replace(/\/$/, "");

    return `${baseURL}/media/${encodeURIComponent(mediaId)}/content`;
  },
};
