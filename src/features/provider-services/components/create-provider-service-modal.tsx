"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  LoaderCircle,
  Plus,
  X,
} from "lucide-react";

import type { CatalogCategory, CatalogService } from "@/api/types/catalog";
import { catalogService } from "@/api/services/catalog.service";
import { providerServiceService } from "@/api/services/provider-service.service";

type Props = {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
};

export default function CreateProviderServiceModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [categories, setCategories] = useState<CatalogCategory[]>([]);
  const [services, setServices] = useState<CatalogService[]>([]);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [price, setPrice] = useState("");

  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingServices, setLoadingServices] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !saving) onClose();
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, saving, onClose]);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function loadCategories() {
      try {
        setLoadingCategories(true);
        setError("");

        const data = await catalogService.getCategories();

        if (!cancelled) setCategories(data);
      } catch (err) {
        console.error("Failed to load service categories:", err);

        if (!cancelled) {
          setError("Unable to load service categories. Please try again.");
        }
      } finally {
        if (!cancelled) setLoadingCategories(false);
      }
    }

    void loadCategories();

    return () => {
      cancelled = true;
    };
  }, [open]);

  async function handleCategoryChange(categoryId: string) {
    setSelectedCategory(categoryId);
    setSelectedService("");
    setServices([]);
    setError("");

    if (!categoryId) return;

    try {
      setLoadingServices(true);

      const category = await catalogService.getCategory(categoryId);
      setServices(category.services);
    } catch (err) {
      console.error("Failed to load category services:", err);
      setError("Unable to load services for this category.");
    } finally {
      setLoadingServices(false);
    }
  }

  function resetForm() {
    setSelectedCategory("");
    setSelectedService("");
    setPrice("");
    setServices([]);
    setError("");
  }

  async function handleSubmit() {
    const numericPrice = Number(price);

    if (!selectedCategory) {
      setError("Please select a category.");
      return;
    }

    if (!selectedService) {
      setError("Please select a service.");
      return;
    }

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError("Enter a valid price greater than zero.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await providerServiceService.createService({
        serviceItemId: selectedService,
        price: numericPrice,
      });

      resetForm();
      onCreated();
      onClose();
    } catch (err) {
      console.error("Failed to create provider service:", err);
      setError("We couldn't add this service. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#020B08]/85 p-4 backdrop-blur-md"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-provider-service-title"
        className="relative flex max-h-[82dvh] min-h-0 w-[min(100%,380px)] shrink-0 flex-col overflow-hidden rounded-[24px] border border-[#28513E] bg-[#08251C] shadow-[0_25px_90px_rgba(0,0,0,0.65)] sm:max-h-[min(86dvh,720px)] sm:w-full sm:max-w-[480px]"
      >
        <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-emerald-400/[0.08] blur-[75px]" />

        {/* Header */}
        <div className="relative flex shrink-0 items-start justify-between gap-3 border-b border-white/[0.06] px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-6">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#39704F]/50 bg-[#143B2A] text-[#A9D6B5] sm:h-11 sm:w-11 sm:rounded-2xl">
              <BriefcaseBusiness size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#21D58A]">
                Service catalogue
              </p>

              <h2
                id="add-provider-service-title"
                className="mt-1 text-[18px] font-bold tracking-tight text-[#F0F6F1] sm:mt-1.5 sm:text-[22px]"
              >
                Add a service
              </h2>

              <p className="mt-1 text-[10px] leading-5 text-[#91AD9B] sm:text-[11px]">
                Choose what you offer and set your listed price.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close add service dialog"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-[#A7BCAF] transition hover:border-[#47785A] hover:bg-[#153B2B] hover:text-white disabled:opacity-40 sm:h-9 sm:w-9"
          >
            <X size={17} />
          </button>
        </div>

        {/* Scrollable content: scrollbar hidden, scrolling retained */}
        <div className="relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:space-y-5 sm:px-6 sm:py-5">
          <div>
            <label
              htmlFor="provider-service-category"
              className="mb-2 block text-[11px] font-semibold text-[#C8D9CD]"
            >
              Category
            </label>

            <div className="relative">
              <select
                id="provider-service-category"
                value={selectedCategory}
                onChange={(event) =>
                  void handleCategoryChange(event.target.value)
                }
                disabled={loadingCategories || saving}
                className="h-11 w-full appearance-none rounded-xl border border-[#315743] bg-[#061D16] px-3.5 pr-10 text-[12px] text-[#E6EFE8] outline-none transition focus:border-[#36C989] focus:ring-2 focus:ring-[#36C989]/10 disabled:opacity-50 sm:h-12 sm:px-4"
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#91AA9B]"
              />
            </div>

            {loadingCategories && (
              <p className="mt-2 flex items-center gap-2 text-[10px] text-[#91AD9B]">
                <LoaderCircle size={12} className="animate-spin" />
                Loading categories...
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="provider-service-item"
              className="mb-2 block text-[11px] font-semibold text-[#C8D9CD]"
            >
              Service
            </label>

            <div className="relative">
              <select
                id="provider-service-item"
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                disabled={!selectedCategory || loadingServices || saving}
                className="h-11 w-full appearance-none rounded-xl border border-[#315743] bg-[#061D16] px-3.5 pr-10 text-[12px] text-[#E6EFE8] outline-none transition focus:border-[#36C989] focus:ring-2 focus:ring-[#36C989]/10 disabled:cursor-not-allowed disabled:opacity-45 sm:h-12 sm:px-4"
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#91AA9B]"
              />
            </div>

            {loadingServices && (
              <p className="mt-2 flex items-center gap-2 text-[10px] text-[#91AD9B]">
                <LoaderCircle size={12} className="animate-spin" />
                Loading services...
              </p>
            )}

            {selectedCategory && !loadingServices && services.length === 0 && (
              <p className="mt-2 text-[10px] leading-5 text-[#91AD9B]">
                No active services are available in this category.
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="provider-service-price"
              className="mb-2 block text-[11px] font-semibold text-[#C8D9CD]"
            >
              Your listed price (₦)
            </label>

            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-[#8BA895]">
                ₦
              </span>

              <input
                id="provider-service-price"
                type="number"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="e.g. 15000"
                disabled={saving}
                className="h-11 w-full rounded-xl border border-[#315743] bg-[#061D16] pl-8 pr-3.5 text-[13px] text-[#F0F6F1] outline-none transition placeholder:text-[#607D6C] focus:border-[#36C989] focus:ring-2 focus:ring-[#36C989]/10 disabled:opacity-50 sm:h-12 sm:pl-9 sm:pr-4"
              />
            </div>

            <p className="mt-2 text-[10px] leading-5 text-[#829E8E]">
              Set the price customers will see when they discover your listing.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-[#75423C] bg-[#321F1D] p-3 text-[11px] leading-5 text-[#E8B5AC]"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="flex items-start gap-2 rounded-xl border border-[#28513E] bg-[#0D3023] p-3">
            <CheckCircle2
              size={15}
              className="mt-0.5 shrink-0 text-[#66D99C]"
            />
            <p className="text-[10px] leading-5 text-[#A5C3AE]">
              You can update your listed price or deactivate this service
              whenever you need to.
            </p>
          </div>
        </div>

        {/* Fixed action area */}
        <div className="relative shrink-0 border-t border-white/[0.07] bg-[#08251C] px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 sm:px-6 sm:pb-5 sm:pt-4">
          <div className="flex gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="min-h-11 flex-1 rounded-xl border border-[#315743] bg-[#0B2C20] px-3 text-[11px] font-semibold text-[#C5D8CA] transition hover:bg-[#123A2A] disabled:opacity-50 sm:px-4"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => void handleSubmit()}
              disabled={
                saving ||
                loadingCategories ||
                loadingServices ||
                !selectedService ||
                !price
              }
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00C978] to-[#00A95F] px-3 text-[11px] font-bold text-[#032017] shadow-lg shadow-emerald-950/20 transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45 sm:px-4"
            >
              {saving ? (
                <>
                  <LoaderCircle size={15} className="animate-spin" />
                  Adding...
                </>
              ) : (
                <>
                  <Plus size={15} />
                  Add service
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>,
    document.body,
  );
}
