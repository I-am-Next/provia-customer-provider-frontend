"use client";

import { ImagePlus, LoaderCircle, Trash2, UploadCloud } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export type BookingPhotoItem = {
  id: string;
  name: string;
  previewUrl: string;
  status: "uploading" | "uploaded" | "failed";
  error?: string;
};

type Props = {
  photos: BookingPhotoItem[];
  onSelectFiles: (files: File[]) => void;
  onRemove: (id: string) => void;
  disabled?: boolean;
  selectionError?: string | null;
};

export default function BookingPhotoUpload({
  photos,
  onSelectFiles,
  onRemove,
  disabled = false,
  selectionError,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const maxFiles = 10;
  const remaining = Math.max(0, maxFiles - photos.length);

  function handleFiles(files: FileList | null) {
    if (!files || disabled) return;

    const selected = Array.from(files).slice(0, remaining);
    if (selected.length > 0) onSelectFiles(selected);

    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <section className="rounded-[22px] border border-[#174735] bg-[#061E17] p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#087D5A]/50 bg-[#08291E] text-[#20D99B]">
          <ImagePlus size={19} />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-[#EDF7F0]">
            Add photos{" "}
            <span className="font-normal text-[#78998A]">(optional)</span>
          </h3>
          <p className="mt-1.5 text-[11px] leading-5 text-[#91AA9B]">
            Photos help the professional understand the work before preparing a
            quote. JPEG, PNG or WebP, up to 10 MB each.
          </p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        disabled={disabled || remaining === 0}
        className="hidden"
        onChange={(event) => handleFiles(event.target.files)}
      />

      <button
        type="button"
        disabled={disabled || remaining === 0}
        onClick={() => inputRef.current?.click()}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#20D99B]/50 bg-transparent px-4 py-5 text-xs font-semibold text-[#8EF2C5] transition hover:border-[#20D99B] hover:bg-[#20D99B]/[0.04] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <UploadCloud size={17} />
        {remaining === 0 ? "Maximum photos selected" : "Choose photos"}
      </button>

      {selectionError && (
        <p className="mt-3 rounded-xl border border-red-400/20 bg-red-400/[0.05] p-3 text-xs leading-5 text-red-300">
          {selectionError}
        </p>
      )}

      <p className="mt-2 text-center text-[10px] text-[#78998A]">
        {photos.length} of {maxFiles} photos selected
      </p>

      {photos.length > 0 && (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-xl border border-[#174735] bg-[#041A13]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={photo.previewUrl}
                  alt={photo.name}
                  fill
                  unoptimized
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, 180px"
                />

                {photo.status === "uploading" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                    <LoaderCircle
                      className="animate-spin text-[#20D99B]"
                      size={25}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[10px] text-[#DDECE2]">
                    {photo.name}
                  </p>
                  <p
                    className={`mt-1 text-[9px] ${
                      photo.status === "uploaded"
                        ? "text-[#20D99B]"
                        : photo.status === "failed"
                          ? "text-red-400"
                          : "text-[#91AA9B]"
                    }`}
                  >
                    {photo.status === "uploaded"
                      ? "Uploaded"
                      : photo.status === "failed"
                        ? (photo.error ?? "Upload failed")
                        : "Uploading..."}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={disabled || photo.status === "uploading"}
                  onClick={() => onRemove(photo.id)}
                  aria-label={`Remove ${photo.name}`}
                  className="rounded-lg border border-transparent p-2 text-[#91AA9B] transition hover:border-red-400/30 hover:text-red-300 disabled:opacity-30"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
