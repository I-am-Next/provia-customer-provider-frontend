"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  Pencil,
  X,
} from "lucide-react";

import { providerServiceService } from "@/api/services/provider-service.service";
import type { ProviderService } from "@/api/types/provider-service";

type Props = {
  open: boolean;
  service: ProviderService | null;
  onClose: () => void;
  onUpdated: () => void;
};

export default function EditProviderServiceModal({
  open,
  service,
  onClose,
  onUpdated,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (service) {
      setPrice(String(service.price));
      setError("");
    }
  }, [service]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !loading) onClose();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, loading, onClose]);

  if (!open || !service || !mounted) return null;

  async function handleSubmit() {
    if (!service) return;

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError("Enter a valid price greater than zero.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await providerServiceService.updateService(service.id, {
        price: numericPrice,
      });

      onUpdated();
    } catch (err) {
      console.error("Failed to update provider service:", err);
      setError("We couldn't update this service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#020B08]/85 p-4 backdrop-blur-md"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-provider-service-title"
        className="relative flex max-h-[82dvh] min-h-0 w-[min(100%,380px)] shrink-0 flex-col overflow-hidden rounded-[24px] border border-[#28513E] bg-[#08251C] shadow-[0_25px_90px_rgba(0,0,0,0.65)] sm:max-h-[min(86dvh,650px)] sm:w-full sm:max-w-[480px]"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-emerald-400/[0.08] blur-[75px]" />

        {/* Header */}
        <div className="relative flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.06] px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39704F]/50 bg-[#143B2A] text-[#A9D6B5]">
              <Pencil size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#21D58A]">
                Service catalogue
              </p>

              <h2
                id="edit-provider-service-title"
                className="mt-1 text-[18px] font-bold tracking-tight text-[#F0F6F1] sm:text-[21px]"
              >
                Edit your service
              </h2>

              <p className="mt-1 text-[11px] leading-5 text-[#91AD9B]">
                Update the price customers see on your listing.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close edit service dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-[#A7BCAF] transition hover:border-[#47785A] hover:bg-[#153B2B] hover:text-white disabled:opacity-40"
          >
            <X size={17} />
          </button>
        </div>

        {/* Scrollable form content */}
        <div className="relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:space-y-5 sm:px-6 sm:py-5">
          <div>
            <label className="mb-2 block text-[12px] font-semibold text-[#C8D9CD]">
              Service name
            </label>

            <div className="flex min-h-12 items-center gap-3 rounded-xl border border-[#315743] bg-[#061D16] px-3.5 py-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#153B2A] text-[#91CBA3]">
                <CheckCircle2 size={15} />
              </span>

              <span className="break-words text-[13px] font-medium text-[#DCEBE0]">
                {service.serviceName}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="edit-provider-service-price"
              className="mb-2 block text-[12px] font-semibold text-[#C8D9CD]"
            >
              Listed price (₦)
            </label>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-[#8BA895]">
                ₦
              </span>

              <input
                id="edit-provider-service-price"
                type="number"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                disabled={loading}
                placeholder="Enter your price"
                className="h-12 w-full rounded-xl border border-[#315743] bg-[#061D16] pl-8 pr-3.5 text-[14px] text-[#F0F6F1] outline-none transition placeholder:text-[#607D6C] focus:border-[#36C989] focus:ring-2 focus:ring-[#36C989]/10 disabled:opacity-50"
              />
            </div>

            <p className="mt-2 text-[11px] leading-5 text-[#829E8E]">
              Customers will see this price when they discover your service.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#75423C] bg-[#321F1D] p-3 text-[12px] leading-5 text-[#E8B5AC]"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-xl border border-[#28513E] bg-[#0D3023] p-3">
            <CheckCircle2
              size={16}
              className="mt-0.5 shrink-0 text-[#66D99C]"
            />
            <p className="text-[11px] leading-5 text-[#A5C3AE]">
              Your service category and listing remain unchanged. Only the
              listed price will be updated.
            </p>
          </div>
        </div>

        {/* Fixed action area */}
        <div className="relative shrink-0 border-t border-white/[0.07] bg-[#08251C] px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 sm:px-6 sm:pb-5 sm:pt-4">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="min-h-12 flex-1 rounded-xl border border-[#315743] bg-[#0B2C20] px-3 text-[12px] font-semibold text-[#C5D8CA] transition hover:bg-[#123A2A] disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={loading || !price}
              onClick={() => void handleSubmit()}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00C978] to-[#00A95F] px-3 text-[12px] font-bold text-[#032017] shadow-lg shadow-emerald-950/20 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {loading ? (
                <>
                  <LoaderCircle size={15} className="animate-spin" />
                  Saving...
                </>
              ) : (
                "Save changes"
              )}
            </button>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}
