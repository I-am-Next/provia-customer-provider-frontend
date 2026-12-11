"use client";

import {
  Pencil,
  Power,
  Trash2,
  Wrench,
  Loader2,
  CalendarDays,
  MapPin,
  Monitor,
  ArrowUpRight,
} from "lucide-react";

import type { ProviderService } from "@/api/types/provider-service";

type Props = {
  service: ProviderService;
  busy?: boolean;
  onEdit: () => void;
  onToggle: () => void;
  onDelete: () => void;
};

const serviceModeLabels = {
  ONSITE: "On-site",
  REMOTE: "Remote",
  BOTH: "On-site and remote",
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function ProviderServiceCard({
  service,
  busy = false,
  onEdit,
  onToggle,
  onDelete,
}: Props) {
  const modeLabel =
    serviceModeLabels[service.serviceMode] ?? "Service mode unavailable";

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(service.price);

  return (
    <article
      className={`group relative overflow-hidden rounded-[24px] border p-4 shadow-[0_12px_35px_rgba(0,0,0,0.12)] transition duration-300 sm:p-5 ${
        service.active
          ? "border-[#214A3A] bg-gradient-to-br from-[#0E2D24] via-[#0B251F] to-[#091E1D] hover:border-[#347052]"
          : "border-[#283B38] bg-gradient-to-br from-[#102522] via-[#0D211F] to-[#091C1D] hover:border-[#3B554B]"
      }`}
    >
      {/* Subtle decorative accent */}
      <div
        className={`pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full blur-[65px] ${
          service.active ? "bg-emerald-400/[0.08]" : "bg-amber-300/[0.04]"
        }`}
      />

      <div className="relative">
        {/* Main service identity */}
        <div className="flex items-start gap-3.5">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[17px] border ${
              service.active
                ? "border-emerald-400/15 bg-[#104337] text-[#43D9A4]"
                : "border-white/[0.07] bg-[#1B342E] text-[#A3BCAF]"
            }`}
          >
            <Wrench size={22} strokeWidth={1.9} />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-[15px] font-semibold leading-snug tracking-[-0.02em] text-[#F0F7F1] sm:text-[16px]">
                  {service.serviceName}
                </h3>

                <p className="mt-1 text-[11px] text-[#91B6A2]">
                  {service.categoryName}
                </p>
              </div>

              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-semibold ${
                  service.active
                    ? "border-emerald-400/20 bg-emerald-400/[0.09] text-[#62E5AD]"
                    : "border-amber-300/20 bg-amber-300/[0.08] text-[#E9C46A]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    service.active ? "bg-[#62E5AD]" : "bg-[#E9C46A]"
                  }`}
                />
                {service.active ? "Active" : "Inactive"}
              </span>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 line-clamp-3 text-[12px] leading-[1.75] text-[#A5BDB0]">
          {service.serviceDescription || "No service description provided."}
        </p>

        {/* Metadata */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] text-[#8DA99A]">
            {service.serviceMode === "REMOTE" ? (
              <Monitor size={13} />
            ) : (
              <MapPin size={13} />
            )}
            {modeLabel}
          </span>

          <span className="inline-flex items-center gap-1.5 text-[10px] text-[#8DA99A]">
            <CalendarDays size={13} />
            Added {formatDate(service.createdAt)}
          </span>
        </div>

        {/* Price and actions */}
        <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/[0.07] pt-4">
          <div className="min-w-0">
            <p className="text-[9px] font-medium uppercase tracking-[0.13em] text-[#789889]">
              Your listed price
            </p>

            <p className="mt-1 text-[21px] font-semibold leading-tight tracking-[-0.04em] text-[#48E0A7]">
              {formattedPrice}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onEdit}
              disabled={busy}
              aria-label={`Edit ${service.serviceName}`}
              title="Edit service"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#345447] bg-[#102E25] text-[#C0D7CA] transition hover:border-emerald-400/40 hover:bg-[#174332] hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Pencil size={16} />
            </button>

            <button
              type="button"
              onClick={onToggle}
              disabled={busy}
              aria-label={
                service.active ? "Deactivate service" : "Activate service"
              }
              title={service.active ? "Deactivate service" : "Activate service"}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition disabled:cursor-not-allowed disabled:opacity-40 ${
                service.active
                  ? "border-[#345447] bg-[#102E25] text-[#C0D7CA] hover:border-amber-300/30 hover:bg-amber-300/[0.08] hover:text-amber-200"
                  : "border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300 hover:bg-emerald-400/[0.15]"
              }`}
            >
              {busy ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Power size={17} />
              )}
            </button>

            <button
              type="button"
              onClick={onDelete}
              disabled={busy}
              aria-label={`Delete ${service.serviceName}`}
              title="Delete service"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/15 bg-red-400/[0.05] text-red-300 transition hover:border-red-400/30 hover:bg-red-400/[0.12] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        {/* Inactive explanation */}
        {!service.active && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-300/10 bg-amber-300/[0.045] px-3 py-2.5">
            <Power size={13} className="mt-0.5 shrink-0 text-amber-300/80" />
            <p className="text-[10px] leading-[1.6] text-[#C7B98E]">
              This service is currently hidden from customer discovery. Activate
              it when you're ready to receive bookings for it.
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
