"use client";

import { useMutation } from "@tanstack/react-query";

import { mediaService } from "@/api/services/media.service";
import type { MediaFileResponse } from "@/api/types/media";

export function useUploadBookingAttachment() {
  return useMutation<MediaFileResponse, Error, File>({
    mutationFn: (file) => mediaService.uploadBookingAttachment(file),
  });
}
