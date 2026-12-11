"use client";

import { BriefcaseBusiness, Package, Wallet } from "lucide-react";

type ProviderEarningsChartProps = {
  materialsAdvances: number;
  labourPayments: number;
  totalReleasedToWallet: number;
  isLoading?: boolean;
  isError?: boolean;
};

const currency = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function ProviderEarningsChart({
  materialsAdvances,
  labourPayments,
  totalReleasedToWallet,
  isLoading = false,
  isError = false,
}: ProviderEarningsChartProps) {
  const materials = Math.max(materialsAdvances || 0, 0);
  const labour = Math.max(labourPayments || 0, 0);
  const breakdownTotal = materials + labour;

  const materialsPercentage =
    breakdownTotal > 0 ? (materials / breakdownTotal) * 100 : 0;

  const labourPercentage =
    breakdownTotal > 0 ? (labour / breakdownTotal) * 100 : 0;

  return (
    <section className="rounded-[26px] border border-[#194638] bg-[#0A2B22] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.025em] text-[#E8F0E9]">
            Earnings breakdown
          </h2>
          <p className="mt-1 text-[11px] text-[#91AD9E]">
            Released earnings by payment type
          </p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#153D30] text-[#A2C9B0]">
          <Wallet size={18} strokeWidth={1.8} />
        </div>
      </div>

      {isLoading ? (
        <div className="mt-6 animate-pulse space-y-4">
          <div className="h-3 w-32 rounded bg-white/[0.07]" />
          <div className="h-8 w-40 rounded-lg bg-white/[0.08]" />
          <div className="h-2.5 w-full rounded-full bg-white/[0.07]" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-24 rounded-[18px] bg-white/[0.04]" />
            <div className="h-24 rounded-[18px] bg-white/[0.04]" />
          </div>
        </div>
      ) : isError ? (
        <div className="mt-5 rounded-2xl border border-[#75433E]/30 bg-[#351F20]/50 p-4">
          <p className="text-xs leading-5 text-[#D9AAA3]">
            Unable to load your earnings breakdown. Please try again later.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-6">
            <p className="text-[11px] text-[#91AD9E]">
              Total released to wallet
            </p>
            <p className="mt-1.5 break-words text-[25px] font-bold tracking-[-0.045em] text-[#F0F5EF]">
              {currency.format(totalReleasedToWallet || 0)}
            </p>
          </div>

          <div
            className="mt-5 flex h-[9px] overflow-hidden rounded-full bg-[#193B30]"
            role="img"
            aria-label={`Materials ${materialsPercentage.toFixed(1)}%, Labour ${labourPercentage.toFixed(1)}%`}
          >
            {breakdownTotal > 0 && (
              <>
                <div
                  className="h-full bg-[#70B596] transition-all duration-500"
                  style={{ width: `${materialsPercentage}%` }}
                />
                <div
                  className="h-full bg-[#A5C3AC] transition-all duration-500"
                  style={{ width: `${labourPercentage}%` }}
                />
              </>
            )}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="min-w-0 rounded-[18px] border border-white/[0.055] bg-[#06221A]/55 p-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#173E30] text-[#9BC7A9]">
                  <Package size={15} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-medium text-[#A8C0B2]">
                  Materials
                </span>
              </div>

              <p className="mt-3 break-words text-[14px] font-semibold text-[#E6EEE7]">
                {currency.format(materials)}
              </p>
              <p className="mt-1 text-[10px] text-[#819C8D]">
                {materialsPercentage.toFixed(1)}% of breakdown
              </p>
            </div>

            <div className="min-w-0 rounded-[18px] border border-white/[0.055] bg-[#06221A]/55 p-3.5">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#303B2D] text-[#B8C7A8]">
                  <BriefcaseBusiness size={15} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-medium text-[#A8C0B2]">
                  Labour
                </span>
              </div>

              <p className="mt-3 break-words text-[14px] font-semibold text-[#E6EEE7]">
                {currency.format(labour)}
              </p>
              <p className="mt-1 text-[10px] text-[#819C8D]">
                {labourPercentage.toFixed(1)}% of breakdown
              </p>
            </div>
          </div>

          <p className="mt-4 border-t border-white/[0.065] pt-4 text-[11px] leading-[1.7] text-[#8DA899]">
            These figures show cumulative materials and labour releases. They
            are not a monthly earnings trend or your current wallet balance.
          </p>
        </>
      )}
    </section>
  );
}
