"use client";

import { useState } from "react";
import { RefreshCw, Wrench, Plus } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

import ProviderServiceCard from "./provider-service-card";
import EditProviderServiceModal from "./edit-provider-service-modal";

import { providerServiceService } from "@/api/services/provider-service.service";
import {
  providerServicesKeys,
  useProviderServices,
} from "../hooks/use-provider-services";

import type { ProviderService } from "@/api/types/provider-service";

export default function ProviderServicesList() {
  const queryClient = useQueryClient();

  const {
    data: services = [],
    isLoading,
    isError,
    refetch,
  } = useProviderServices();

  const [selectedService, setSelectedService] =
    useState<ProviderService | null>(null);

  const [editOpen, setEditOpen] = useState(false);
  const [busyServiceId, setBusyServiceId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  async function refreshServices() {
    await queryClient.invalidateQueries({
      queryKey: providerServicesKeys.mine(),
    });

    await queryClient.refetchQueries({
      queryKey: providerServicesKeys.mine(),
      type: "active",
    });
  }

  async function handleToggle(service: ProviderService) {
    try {
      setActionError("");
      setBusyServiceId(service.id);

      await providerServiceService.toggleService(service.id);
      await refreshServices();
    } catch (error) {
      console.error("Failed to toggle provider service:", error);

      setActionError(
        `Couldn't update "${service.serviceName}". Please try again.`,
      );
    } finally {
      setBusyServiceId(null);
    }
  }

  async function handleDelete(service: ProviderService) {
    const confirmed = window.confirm(
      `Are you sure you want to remove "${service.serviceName}" from your services? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setActionError("");
      setBusyServiceId(service.id);

      await providerServiceService.deleteService(service.id);
      await refreshServices();
    } catch (error) {
      console.error("Failed to delete provider service:", error);

      setActionError(
        `Couldn't remove "${service.serviceName}". Please try again.`,
      );
    } finally {
      setBusyServiceId(null);
    }
  }

  function closeEdit() {
    setEditOpen(false);
    setSelectedService(null);
  }

  if (isLoading) {
    return (
      <div className="grid gap-4">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="h-52 animate-pulse rounded-[24px] border border-[#214A3A] bg-[#0B251F]"
          >
            <div className="space-y-3 p-5">
              <div className="h-10 w-10 rounded-xl bg-white/[0.06]" />
              <div className="h-4 w-2/3 rounded bg-white/[0.06]" />
              <div className="h-3 w-1/2 rounded bg-white/[0.04]" />
              <div className="mt-6 h-8 w-full rounded bg-white/[0.04]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-[24px] border border-red-400/15 bg-[#171F1D] p-6 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-red-400/[0.08] text-red-300">
          <RefreshCw size={19} />
        </div>

        <h3 className="mt-4 text-[14px] font-semibold text-[#F0F5F1]">
          We couldn't load your services
        </h3>

        <p className="mt-2 text-[11px] leading-5 text-[#91A99A]">
          Check your connection and try again.
        </p>

        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#345D47] bg-[#123A2B] px-4 py-2.5 text-[11px] font-semibold text-[#DCEDE1] transition hover:bg-[#194936]"
        >
          <RefreshCw size={14} />
          Retry
        </button>
      </div>
    );
  }

  if (!services.length) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center rounded-[24px] border border-dashed border-[#315343] bg-[#0A241E]/70 px-6 py-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/10 bg-[#103629] text-[#57DDA8]">
          <Wrench size={25} />
        </div>

        <h3 className="mt-4 text-[15px] font-semibold text-[#EDF5EF]">
          Your catalogue is waiting
        </h3>

        <p className="mt-2 max-w-xs text-[11px] leading-[1.7] text-[#91AA9B]">
          Add your first service so customers can discover what you offer and
          book you.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold text-[#E8F1EA]">
            Your listings
          </h3>
          <p className="mt-0.5 text-[10px] text-[#829D8C]">
            Manage your availability and pricing
          </p>
        </div>

        <span className="rounded-full border border-[#28553F] bg-[#0D3023] px-3 py-1.5 text-[10px] font-semibold text-[#A9D3B3]">
          {services.length} {services.length === 1 ? "service" : "services"}
        </span>
      </div>

      {actionError && (
        <div
          role="alert"
          className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-red-400/15 bg-red-400/[0.06] p-3"
        >
          <p className="text-[11px] leading-5 text-red-200">{actionError}</p>

          <button
            type="button"
            onClick={() => setActionError("")}
            className="shrink-0 text-[10px] font-semibold text-red-200"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="grid gap-4">
        {services.map((service) => (
          <ProviderServiceCard
            key={service.id}
            service={service}
            busy={busyServiceId === service.id}
            onEdit={() => {
              setSelectedService(service);
              setEditOpen(true);
            }}
            onToggle={() => void handleToggle(service)}
            onDelete={() => void handleDelete(service)}
          />
        ))}
      </div>

      <EditProviderServiceModal
        open={editOpen}
        service={selectedService}
        onClose={closeEdit}
        onUpdated={() => {
          void refreshServices().then(closeEdit);
        }}
      />
    </>
  );
}
