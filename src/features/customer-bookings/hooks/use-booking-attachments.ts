"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/api/axios/client";

export type BookingAttachment = {
  mediaId: string;
  previewUrl: string;
};

type AttachmentState = {
  attachments: BookingAttachment[];
  loading: boolean;
  error: string | null;
};

export function useBookingAttachments(
  bookingId: string,
  mediaAttachmentIds: string[],
) {
  const [state, setState] = useState<AttachmentState>({
    attachments: [],
    loading: false,
    error: null,
  });

  const mediaIdsKey = mediaAttachmentIds.join("|");

  useEffect(() => {
    let active = true;
    const objectUrls: string[] = [];

    async function loadAttachments() {
      const ids = mediaIdsKey ? mediaIdsKey.split("|") : [];

      if (!bookingId || ids.length === 0) {
        setState({
          attachments: [],
          loading: false,
          error: null,
        });
        return;
      }

      setState({
        attachments: [],
        loading: true,
        error: null,
      });

      const results = await Promise.allSettled(
        ids.map(async (mediaId) => {
          const response = await apiClient.get(
            `/media/${encodeURIComponent(mediaId)}/bookings/${encodeURIComponent(bookingId)}/content`,
            { responseType: "blob" },
          );

          return {
            mediaId,
            blob: response.data as Blob,
          };
        }),
      );

      if (!active) return;

      const attachments: BookingAttachment[] = [];

      for (const result of results) {
        if (result.status !== "fulfilled") continue;

        const previewUrl = URL.createObjectURL(result.value.blob);

        objectUrls.push(previewUrl);

        attachments.push({
          mediaId: result.value.mediaId,
          previewUrl,
        });
      }

      const failedCount = results.filter(
        (result) => result.status === "rejected",
      ).length;

      setState({
        attachments,
        loading: false,
        error:
          failedCount > 0
            ? attachments.length > 0
              ? "Some booking photos could not be loaded."
              : "Booking photos could not be loaded."
            : null,
      });
    }

    void loadAttachments();

    return () => {
      active = false;

      objectUrls.forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, [bookingId, mediaIdsKey]);

  return state;
}
