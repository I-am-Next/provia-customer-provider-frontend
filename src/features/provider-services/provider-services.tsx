"use client";

import { useMemo, useState } from "react";
import { Plus, BriefcaseBusiness, ShieldCheck, Sparkles } from "lucide-react";

import ProviderServicesStats from "./components/provider-services-stats";
import ProviderServicesList from "./components/provider-services-list";
import CreateProviderServiceModal from "./components/create-provider-service-modal";
import { useProviderServices } from "./hooks/use-provider-services";

export default function ProviderServices() {
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const {
    data: services = [],
    isLoading,
    isError,
    refetch,
  } = useProviderServices();

  const stats = useMemo(() => {
    const active = services.filter((service) => service.active).length;

    return {
      total: services.length,
      active,
      inactive: services.length - active,
    };
  }, [services]);

  async function handleServiceCreated() {
    await refetch();
    setCreateModalOpen(false);
  }

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-12 pt-5 font-sans sm:px-6 sm:pt-7 lg:px-8">
      {/* Page introduction */}
      <section className="relative mb-6 overflow-hidden rounded-[24px] border border-[#24523E]/80 bg-gradient-to-br from-[#103729] via-[#09291F] to-[#041C19] p-4 shadow-[0_16px_45px_rgba(0,0,0,0.16)] sm:p-6">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-emerald-400/[0.07] blur-[75px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 h-40 w-40 rounded-full bg-emerald-500/[0.05] blur-[65px]" />

        <div className="relative">
          <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.19em] text-[#8CC6A0]">
            <BriefcaseBusiness size={13} />
            Provider workspace
          </div>

          <div className="mt-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-[23px] font-semibold leading-tight tracking-[-0.035em] text-[#F2F8F3] sm:text-[28px]">
                My services
              </h1>

              <p className="mt-1.5 max-w-lg text-[11px] leading-[1.7] text-[#A9C5B2] sm:text-[13px]">
                Manage the services you offer, update your pricing and control
                which listings customers can discover and book.
              </p>
            </div>

            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#47775A]/40 bg-[#174331]/80 text-[#A6D4B2] sm:flex">
              <BriefcaseBusiness size={21} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCreateModalOpen(true)}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#1B4B35] px-4 py-2 text-[11px] font-semibold text-[#E5F4E8] shadow-lg shadow-black/15 transition hover:bg-[#245B40] active:scale-[0.98]"
            >
              <Plus size={15} />
              Add a service
            </button>

            <span className="inline-flex items-center gap-1.5 text-[10px] text-[#91B39C]">
              <ShieldCheck size={13} />
              You control your listings
            </span>
          </div>
        </div>
      </section>

      {/* Service overview */}
      <section className="mb-6">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#79B990]">
              Your performance
            </p>

            <h2 className="mt-1 text-[16px] font-semibold tracking-tight text-[#EDF5EF]">
              Service overview
            </h2>
          </div>

          <div className="flex items-center gap-1.5 pb-0.5 text-[10px] text-[#8EAD99]">
            <ShieldCheck size={13} />
            Listing status
          </div>
        </div>

        <ProviderServicesStats
          total={stats.total}
          active={stats.active}
          inactive={stats.inactive}
          loading={isLoading}
        />

        {isError && (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-red-400/15 bg-red-400/[0.06] p-3">
            <p className="text-[11px] text-red-200">
              We couldn't refresh your service statistics.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="shrink-0 text-[11px] font-semibold text-emerald-300"
            >
              Retry
            </button>
          </div>
        )}
      </section>

      {/* Service catalogue */}
      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#79B990]">
              Your catalogue
            </p>

            <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-[#EDF5EF]">
              Services you offer
            </h2>

            <p className="mt-1 text-[10px] leading-5 text-[#819E8B]">
              Keep your offerings and prices up to date.
            </p>
          </div>

          <span className="mb-0.5 shrink-0 rounded-full border border-[#28553F] bg-[#0D3023] px-3 py-1.5 text-[10px] font-semibold text-[#A9D3B3]">
            {isLoading ? "Loading..." : `${stats.total} listed`}
          </span>
        </div>

        <ProviderServicesList />
      </section>

      {/* Helpful information */}
      <section className="mt-6 flex gap-3 rounded-2xl border border-[#214B38] bg-gradient-to-br from-[#0C3024] to-[#08251D] p-3.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#174331] text-[#9DCDA9]">
          <Sparkles size={15} />
        </div>

        <div className="min-w-0">
          <h3 className="text-[11px] font-semibold text-[#DDECE0]">
            Make your services stand out
          </h3>

          <p className="mt-1 text-[10px] leading-[1.7] text-[#91AD9B]">
            Keep your prices accurate and your listings updated. Only active
            services are available for customers to discover and book.
          </p>
        </div>
      </section>

      <CreateProviderServiceModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={() => {
          void handleServiceCreated();
        }}
      />
    </main>
  );
}
