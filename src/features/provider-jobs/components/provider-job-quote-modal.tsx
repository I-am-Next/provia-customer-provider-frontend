"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { FileText, X } from "lucide-react";

import type { Booking } from "@/api/types/booking";

export type QuotePayload = {
  labourAmount: number;
  materialsAmount: number;
  estimatedDurationDays: number;
  description: string;
};

type Props = {
  open: boolean;
  booking: Booking | null;
  loading?: boolean;
  error?: string | null;
  onClose: () => void;
  onSubmit: (quote: QuotePayload) => void | Promise<void>;
};

const formatter = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
});

export default function ProviderJobQuoteModal({
  open,
  booking,
  loading = false,
  error,
  onClose,
  onSubmit,
}: Props) {
  const [labourAmount, setLabourAmount] = useState("");
  const [materialsAmount, setMaterialsAmount] = useState("0");
  const [estimatedDurationDays, setEstimatedDurationDays] = useState("1");
  const [description, setDescription] = useState("");

  // Lock background scrolling while the modal is open.
  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !loading) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, loading, onClose]);

  // Reset the form after the modal closes.
  useEffect(() => {
    if (open) {
      return;
    }

    setLabourAmount("");
    setMaterialsAmount("0");
    setEstimatedDurationDays("1");
    setDescription("");
  }, [open]);

  const labour = Number(labourAmount);
  const materials = Number(materialsAmount);
  const duration = Number(estimatedDurationDays);

  const total = useMemo(() => {
    const validLabour = Number.isFinite(labour) ? labour : 0;
    const validMaterials = Number.isFinite(materials) ? materials : 0;

    return validLabour + validMaterials;
  }, [labour, materials]);

  const canSubmit =
    labourAmount.trim() !== "" &&
    Number.isFinite(labour) &&
    labour > 0 &&
    materialsAmount.trim() !== "" &&
    Number.isFinite(materials) &&
    materials >= 0 &&
    Number.isInteger(duration) &&
    duration > 0 &&
    description.trim().length >= 10;

  if (!open || !booking) {
    return null;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit || loading) {
      return;
    }

    await onSubmit({
      labourAmount: labour,
      materialsAmount: materials,
      estimatedDurationDays: duration,
      description: description.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose();
        }
      }}
    >
      <div className="flex min-h-full items-center justify-center">
        <section
          role="dialog"
          aria-modal="true"
          aria-labelledby="provider-quote-title"
          className="my-auto flex max-h-[94vh] w-full max-w-xl flex-col overflow-hidden rounded-[25px] border border-[#285541] bg-[#09231B] shadow-[0_24px_80px_rgba(0,0,0,.55)]"
        >
          {/* Header */}

          <header className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-5 sm:px-6">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#32694B] bg-[#16412E] text-[#B5D9BF]">
                <FileText size={19} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#82B995]">
                  Provider quotation
                </p>

                <h2
                  id="provider-quote-title"
                  className="mt-1 text-xl font-bold tracking-tight text-[#F0F6F0]"
                >
                  Create a quote
                </h2>

                <p className="mt-1 truncate text-xs text-[#9BB4A3]">
                  {booking.serviceName}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              aria-label="Close quotation form"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-[#A8C1B0] transition hover:bg-white/[0.06] disabled:opacity-40"
            >
              <X size={17} />
            </button>
          </header>

          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-1 flex-col"
          >
            {/* Scrollable form body */}

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#8B5148]/50 bg-[#351F20]/60 px-3.5 py-3 text-xs leading-5 text-[#F0C2B9]"
                >
                  {error}
                </div>
              )}

              {/* Customer request */}

              <div className="rounded-2xl border border-[#285541] bg-[#0D3023] p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#86A995]">
                  Customer request
                </p>

                <p className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-[#D4E3D7]">
                  {booking.description ||
                    "No additional description was provided."}
                </p>
              </div>

              {/* Cost fields */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <MoneyField
                  label="Labour cost"
                  value={labourAmount}
                  onChange={setLabourAmount}
                  required
                />

                <MoneyField
                  label="Materials cost"
                  value={materialsAmount}
                  onChange={setMaterialsAmount}
                />
              </div>

              {/* Duration */}

              <div>
                <label
                  htmlFor="quote-duration"
                  className="mb-2 block text-xs font-semibold text-[#C9D9CD]"
                >
                  Estimated duration
                </label>

                <div className="relative">
                  <input
                    id="quote-duration"
                    type="number"
                    min="1"
                    step="1"
                    required
                    value={estimatedDurationDays}
                    onChange={(event) =>
                      setEstimatedDurationDays(event.target.value)
                    }
                    className="h-12 w-full rounded-xl border border-[#285541] bg-[#061B14] px-4 pr-20 text-sm text-white outline-none transition placeholder:text-[#668574] focus:border-[#65A77D] focus:ring-2 focus:ring-[#65A77D]/15"
                  />

                  <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs text-[#87A391]">
                    {duration === 1 ? "day" : "days"}
                  </span>
                </div>
              </div>

              {/* Work description */}

              <div>
                <label
                  htmlFor="quote-description"
                  className="mb-2 block text-xs font-semibold text-[#C9D9CD]"
                >
                  Work description
                </label>

                <textarea
                  id="quote-description"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={1500}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Explain the work included in this quote, materials to be supplied, and any important details..."
                  className="w-full resize-y rounded-xl border border-[#285541] bg-[#061B14] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-[#668574] focus:border-[#65A77D] focus:ring-2 focus:ring-[#65A77D]/15"
                />

                <p className="mt-1.5 text-right text-[10px] text-[#789584]">
                  {description.length}/1500 · At least 10 characters
                </p>
              </div>

              {/* Quote summary */}

              <div className="rounded-2xl border border-[#32694B] bg-gradient-to-br from-[#123B29] to-[#0C2B20] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9BC8A7]">
                  Quote breakdown
                </p>

                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-[#B6CBB9]">
                    <span>Labour</span>

                    <span>
                      ₦{formatter.format(Number.isFinite(labour) ? labour : 0)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[#B6CBB9]">
                    <span>Materials</span>

                    <span>
                      ₦
                      {formatter.format(
                        Number.isFinite(materials) ? materials : 0,
                      )}
                    </span>
                  </div>
                </div>

                <div className="my-3 border-t border-white/10" />

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] text-[#A1BBA7]">
                      Estimated total
                    </p>

                    <p className="mt-1 text-2xl font-bold tracking-tight text-white">
                      ₦{formatter.format(total)}
                    </p>
                  </div>

                  <p className="max-w-[135px] text-right text-[10px] leading-4 text-[#9FC2A8]">
                    Final service fee, if applicable, is determined by Provia.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}

            <footer className="flex flex-col-reverse gap-2 border-t border-white/[0.08] bg-[#071D16] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={onClose}
                disabled={loading}
                className="h-11 rounded-xl border border-[#315746] px-5 text-xs font-semibold text-[#C1D2C5] transition hover:bg-white/[0.04] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={!canSubmit || loading}
                className="h-11 rounded-xl bg-[#2E8054] px-6 text-xs font-bold text-white shadow-[0_6px_18px_rgba(22,105,64,.22)] transition hover:bg-[#399664] disabled:cursor-not-allowed disabled:opacity-45"
              >
                {loading ? "Submitting quote..." : "Send quote to customer"}
              </button>
            </footer>
          </form>
        </section>
      </div>
    </div>
  );
}

function MoneyField({
  label,
  value,
  onChange,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-[#C9D9CD]">
        {label}
        {required ? " *" : ""}
      </label>

      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-xs font-semibold text-[#8EAD98]">
          ₦
        </span>

        <input
          type="number"
          min="0"
          step="0.01"
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="0"
          className="h-12 w-full rounded-xl border border-[#285541] bg-[#061B14] pl-9 pr-4 text-sm text-white outline-none transition placeholder:text-[#668574] focus:border-[#65A77D] focus:ring-2 focus:ring-[#65A77D]/15"
        />
      </div>
    </div>
  );
}
