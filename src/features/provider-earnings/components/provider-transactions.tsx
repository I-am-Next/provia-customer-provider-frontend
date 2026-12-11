"use client";

import { ReceiptText, RotateCw } from "lucide-react";

import { useProviderWalletTransactions } from "../hooks/use-provider-financial-summary";
import { TransactionItem } from "./transaction-item";

export function ProviderTransactions() {
  const {
    data: transactions,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useProviderWalletTransactions();

  const recentTransactions = transactions?.slice(0, 5) ?? [];

  return (
    <section className="rounded-[26px] border border-[#173C40] bg-[#08272A] p-5 shadow-[0_12px_32px_rgba(0,0,0,0.12)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold tracking-[-0.025em] text-[#E8F0ED]">
            Recent transactions
          </h2>
          <p className="mt-1 text-[11px] text-[#91AAA9]">
            Your latest wallet activity
          </p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10383A] text-[#80C9B0]">
          <ReceiptText size={18} strokeWidth={1.8} />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex animate-pulse items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-white/[0.07]" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-32 rounded bg-white/[0.07]" />
                <div className="h-2.5 w-20 rounded bg-white/[0.05]" />
              </div>
              <div className="h-3 w-20 rounded bg-white/[0.07]" />
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-[#75433E]/30 bg-[#351F20]/40 p-4">
          <p className="text-sm font-medium text-[#E0B1AA]">
            Couldn't load your transactions.
          </p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#8DD4B3]"
          >
            <RotateCw size={14} />
            Try again
          </button>
        </div>
      ) : recentTransactions.length === 0 ? (
        <div className="rounded-[18px] border border-dashed border-white/[0.10] bg-[#041F21]/40 px-4 py-8 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#123739] text-[#8EBBB1]">
            <ReceiptText size={20} />
          </div>
          <p className="text-sm font-semibold text-[#E3ECE8]">
            No transactions yet
          </p>
          <p className="mt-1 text-xs text-[#829D9B]">
            Your wallet activity will appear here.
          </p>
        </div>
      ) : (
        <>
          <div className="divide-y divide-white/[0.065]">
            {recentTransactions.map((transaction) => (
              <TransactionItem
                key={transaction.transactionId}
                transaction={transaction}
              />
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between gap-3 border-t border-white/[0.065] pt-3">
            <p className="text-[10px] text-[#829D9B]">
              Showing latest {recentTransactions.length}
              {transactions && transactions.length > 5
                ? ` of ${transactions.length}`
                : ""}{" "}
              transactions
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              disabled={isFetching}
              aria-label="Refresh transactions"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#8FAEAA] transition hover:bg-white/[0.06] hover:text-[#91D8B8] disabled:opacity-50"
            >
              <RotateCw
                size={15}
                className={isFetching ? "animate-spin" : ""}
              />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
