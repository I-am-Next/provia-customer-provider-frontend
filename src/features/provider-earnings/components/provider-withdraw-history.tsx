"use client";

import {
  ArrowDownToLine,
  CheckCircle2,
  Clock3,
  RefreshCw,
  XCircle,
} from "lucide-react";

import type { Withdrawal } from "@/api/types/wallet";
import { useProviderWithdrawals } from "../hooks/use-provider-financial-summary";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat("en-NG", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

function getWithdrawalStatus(status: Withdrawal["status"]) {
  switch (status) {
    case "COMPLETED":
      return {
        label: "Completed",
        icon: CheckCircle2,
        className: "bg-[#104331] text-[#8BD5AA]",
      };

    case "PROCESSING":
      return {
        label: "Processing",
        icon: RefreshCw,
        className: "bg-[#163B48] text-[#91C9DE]",
      };

    case "PENDING":
      return {
        label: "Pending",
        icon: Clock3,
        className: "bg-[#403923] text-[#D8C18A]",
      };

    case "FAILED":
      return {
        label: "Failed",
        icon: XCircle,
        className: "bg-[#462725] text-[#E2A29B]",
      };

    case "CANCELLED":
      return {
        label: "Cancelled",
        icon: XCircle,
        className: "bg-[#30383A] text-[#B0BFC0]",
      };

    default:
      return {
        label: status,
        icon: Clock3,
        className: "bg-white/[0.07] text-[#B7C8C1]",
      };
  }
}

export function ProviderWithdrawHistory() {
  const {
    data: withdrawals,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useProviderWithdrawals();

  return (
    <section className="rounded-[26px] border border-[#173C40] bg-[#08272A] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.025em] text-[#E8F0ED]">
            Withdrawal history
          </h2>
          <p className="mt-1 text-[11px] text-[#91AAA9]">
            Track money withdrawn from your wallet
          </p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10383A] text-[#8ACCB5]">
          <ArrowDownToLine size={18} strokeWidth={1.8} />
        </div>
      </div>

      {isLoading ? (
        <div className="animate-pulse space-y-4">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/[0.07]" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-28 rounded bg-white/[0.07]" />
                <div className="h-2.5 w-20 rounded bg-white/[0.05]" />
              </div>
              <div className="h-3 w-20 rounded bg-white/[0.07]" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-[#75433E]/30 bg-[#351F20]/40 p-4">
          <p className="text-sm text-[#E0B1AA]">
            Unable to load withdrawal history.
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#8DD4B3]"
          >
            <RefreshCw size={14} />
            Try again
          </button>
        </div>
      ) : !withdrawals?.length ? (
        <div className="rounded-[18px] border border-dashed border-white/[0.09] bg-[#041F21]/40 px-4 py-7 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#123739] text-[#8FB9B2]">
            <ArrowDownToLine size={20} strokeWidth={1.7} />
          </div>

          <p className="text-[13px] font-semibold text-[#E3ECE8]">
            No withdrawals yet
          </p>

          <p className="mx-auto mt-1 max-w-[220px] text-[11px] leading-5 text-[#829D9B]">
            Your withdrawal requests will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="divide-y divide-white/[0.065]">
            {withdrawals.map((withdrawal) => {
              const status = getWithdrawalStatus(withdrawal.status);
              const StatusIcon = status.icon;

              return (
                <div
                  key={withdrawal.withdrawalId}
                  className="flex items-center justify-between gap-3 py-4 first:pt-1 last:pb-1"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#10383A] text-[#8ACCB5]">
                      <ArrowDownToLine size={17} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-[#E5EEEA]">
                        Withdrawal request
                      </p>

                      <p className="mt-1 text-[10px] text-[#819C9A]">
                        {formatDate(withdrawal.requestedAt)}
                      </p>

                      <span
                        className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${status.className}`}
                      >
                        <StatusIcon size={11} />
                        {status.label}
                      </span>
                    </div>
                  </div>

                  <p className="shrink-0 text-right text-[12px] font-bold tabular-nums text-[#E6EFEB]">
                    {formatCurrency(withdrawal.amount)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex justify-end border-t border-white/[0.065] pt-3">
            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[10px] font-semibold text-[#91AAA9] transition hover:bg-white/[0.05] hover:text-[#91D8B8] disabled:opacity-50"
            >
              <RefreshCw
                size={13}
                className={isFetching ? "animate-spin" : ""}
              />
              Refresh history
            </button>
          </div>
        </>
      )}
    </section>
  );
}
