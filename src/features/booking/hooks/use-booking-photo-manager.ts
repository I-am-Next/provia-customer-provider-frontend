"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useUploadBookingAttachment } from "./use-upload-booking-attachment";
import {
  BOOKING_MEDIA_RULES,
  validateBookingMediaCount,
  validateBookingMediaFile,
} from "../utils/booking-media";
import type { BookingPhotoItem } from "../components/booking-photo-upload";

type InternalPhoto = BookingPhotoItem & {
  file: File;
  mediaId?: string;
};

export function useBookingPhotoManager() {
  const [photos, setPhotos] = useState<InternalPhoto[]>([]);
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const photosRef = useRef<InternalPhoto[]>([]);
  const { mutateAsync: uploadAttachment } = useUploadBookingAttachment();

  const replacePhotos = useCallback((next: InternalPhoto[]) => {
    photosRef.current = next;
    setPhotos(next);
  }, []);

  const updatePhoto = useCallback(
    (photoId: string, updater: (photo: InternalPhoto) => InternalPhoto) => {
      replacePhotos(
        photosRef.current.map((photo) =>
          photo.id === photoId ? updater(photo) : photo,
        ),
      );
    },
    [replacePhotos],
  );

  const uploadOne = useCallback(
    async (photo: InternalPhoto) => {
      updatePhoto(photo.id, (current) => ({
        ...current,
        status: "uploading",
        error: undefined,
      }));

      try {
        const result = await uploadAttachment(photo.file);

        if (!result.mediaId) {
          throw new Error("The media service did not return a media ID.");
        }

        updatePhoto(photo.id, (current) => ({
          ...current,
          status: "uploaded",
          mediaId: result.mediaId,
          error: undefined,
        }));
      } catch (error) {
        updatePhoto(photo.id, (current) => ({
          ...current,
          status: "failed",
          error:
            error instanceof Error ? error.message : "Photo upload failed.",
        }));
      }
    },
    [uploadAttachment, updatePhoto],
  );

  const addFiles = useCallback(
    async (files: File[]) => {
      setSelectionError(null);

      if (files.length === 0) return;

      const current = photosRef.current;
      const countValidation = validateBookingMediaCount(
        current.length,
        files.length,
      );

      if (!countValidation.valid) {
        setSelectionError(countValidation.reason);
        return;
      }

      const additions: InternalPhoto[] = [];
      const rejected: string[] = [];

      for (const file of files) {
        const validation = validateBookingMediaFile(file);

        if (!validation.valid) {
          rejected.push(`${file.name}: ${validation.reason}`);
          continue;
        }

        additions.push({
          id: crypto.randomUUID(),
          name: file.name,
          previewUrl: URL.createObjectURL(file),
          status: "uploading",
          file,
        });
      }

      if (rejected.length > 0) {
        setSelectionError(rejected.join(" "));
      }

      if (additions.length === 0) return;

      replacePhotos([...current, ...additions]);

      await Promise.all(additions.map(uploadOne));
    },
    [replacePhotos, uploadOne],
  );

  const retry = useCallback(
    async (photoId: string) => {
      const photo = photosRef.current.find((item) => item.id === photoId);

      if (!photo || photo.status !== "failed") return;

      await uploadOne(photo);
    },
    [uploadOne],
  );

  const remove = useCallback(
    (photoId: string) => {
      const photo = photosRef.current.find((item) => item.id === photoId);

      if (!photo || photo.status === "uploading") return;

      URL.revokeObjectURL(photo.previewUrl);

      replacePhotos(photosRef.current.filter((item) => item.id !== photoId));
    },
    [replacePhotos],
  );

  const clear = useCallback(() => {
    photosRef.current.forEach((photo) => {
      URL.revokeObjectURL(photo.previewUrl);
    });

    replacePhotos([]);
    setSelectionError(null);
  }, [replacePhotos]);

  useEffect(() => {
    return () => {
      photosRef.current.forEach((photo) => {
        URL.revokeObjectURL(photo.previewUrl);
      });
    };
  }, []);

  const mediaAttachmentIds = photos.flatMap((photo) =>
    photo.status === "uploaded" && photo.mediaId ? [photo.mediaId] : [],
  );

  const isUploading = photos.some((photo) => photo.status === "uploading");
  const hasFailedUploads = photos.some((photo) => photo.status === "failed");

  return {
    photos,
    addFiles,
    retry,
    remove,
    clear,
    mediaAttachmentIds,
    selectionError,
    isUploading,
    hasFailedUploads,
    allUploaded: !isUploading && !hasFailedUploads,
    canAddMore: photos.length < BOOKING_MEDIA_RULES.maxFiles,
  };
}
