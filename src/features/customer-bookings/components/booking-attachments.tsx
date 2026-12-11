"use client";

import { ImageIcon, LoaderCircle } from "lucide-react";
import { useBookingAttachments } from "../hooks/use-booking-attachments";

type Props = {
  bookingId: string;
  mediaAttachmentIds: string[];
};

export default function BookingAttachments({
  bookingId,
  mediaAttachmentIds,
}: Props) {
  const { attachments, loading, error } = useBookingAttachments(
    bookingId,
    mediaAttachmentIds,
  );

  if (mediaAttachmentIds.length === 0) {
    return null;
  }

  return (
    <section className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
      <div className="flex items-center gap-3">
        <ImageIcon className="text-emerald-400" size={21} />

        <div>
          <h3 className="font-bold text-white">Job photos</h3>
          <p className="text-sm text-slate-400">
            Photos attached to your booking request
          </p>
        </div>
      </div>

      {loading && (
        <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
          <LoaderCircle size={18} className="animate-spin" />
          Loading photos...
        </div>
      )}

      {error && <p className="mt-5 text-sm text-amber-300">{error}</p>}

      {!loading && attachments.length > 0 && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {attachments.map((attachment) => (
            <a
              key={attachment.mediaId}
              href={attachment.previewUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl border border-white/10 bg-black/20"
            >
              <img
                src={attachment.previewUrl}
                alt="Photo attached to booking"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
