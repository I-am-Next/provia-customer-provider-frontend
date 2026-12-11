"use client";

import { useState } from "react";
import { LockKeyhole } from "lucide-react";

import { ProviderEarningsHeader } from "./components/provider-earnings-header";
import { ProviderEarningsWallet } from "./components/provider-earnings-wallet";
import { ProviderEarningsChart } from "./components/provider-earnings-chart";
import { ProviderTransactions } from "./components/provider-transactions";
import { ProviderWithdrawHistory } from "./components/provider-withdraw-history";
import { ProviderWithdrawalModal } from "./components/provider-withdrawal-modal";

import { useProviderFinancialSummary } from "./hooks/use-provider-financial-summary";

const currency = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

type EscrowOverviewProps = {
  amount: number;
  activeEscrows: number;
  isLoading: boolean;
  isError: boolean;
};

function EscrowOverview({
  amount,
  activeEscrows,
  isLoading,
  isError,
}: EscrowOverviewProps) {
  return (
    <section className="rounded-[25px] border border-[#194637] bg-[#0A2B22] p-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#83AD96]">
            Escrow overview
          </p>

          <h2 className="mt-1.5 text-[15px] font-semibold text-[#E5EEE6]">
            Funds in escrow
          </h2>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173A30] text-[#A5C6B0]">
          <LockKeyhole size={17} />
        </div>
      </div>

      <p className="mt-5 break-words text-[25px] font-bold tracking-[-0.04em] text-[#EDF2EC]">
        {isLoading
          ? "Loading..."
          : isError
            ? "Unavailable"
            : currency.format(amount)}
      </p>

      <p className="mt-1.5 text-[11px] text-[#91AA9C]">
        {isError
          ? "Escrow information could not be loaded."
          : `${activeEscrows} active ${
              activeEscrows === 1 ? "escrow" : "escrows"
            }`}
      </p>

      <p className="mt-4 border-t border-white/[0.06] pt-3 text-[11px] leading-5 text-[#849E90]">
        Funds held in escrow are separate from your available wallet balance.
      </p>
    </section>
  );
}

export function ProviderEarnings() {
  const [withdrawalOpen, setWithdrawalOpen] = useState(false);

  const {
    data: summary,
    isLoading,
    isError,
    refetch,
  } = useProviderFinancialSummary();

  const wallet = summary?.wallet;
  const earnings = summary?.earnings;
  const escrow = summary?.escrow;

  const availableBalance = wallet?.availableBalance ?? 0;
  const pendingBalance = wallet?.pendingBalance ?? 0;
  const reservedBalance = wallet?.reservedBalance ?? 0;
  const releasedToWallet = earnings?.totalReleasedToWallet ?? 0;

  return (
    <main
      className="min-h-full bg-[#031A14] px-4 pb-10 pt-6 sm:px-5"
      style={{
        paddingTop: "max(env(safe-area-inset-top), 24px)",
      }}
    >
      <div className="mx-auto w-full max-w-[460px]">
        <ProviderEarningsHeader />

        <div className="space-y-5">
          <ProviderEarningsWallet
            availableBalance={availableBalance}
            pendingBalance={pendingBalance}
            reservedBalance={reservedBalance}
            releasedToWallet={releasedToWallet}
            isLoading={isLoading}
            isError={isError}
            onRetry={() => void refetch()}
            onWithdraw={() => setWithdrawalOpen(true)}
          />

          <ProviderEarningsChart
            materialsAdvances={earnings?.materialsAdvances ?? 0}
            labourPayments={earnings?.labourPayments ?? 0}
            totalReleasedToWallet={releasedToWallet}
            isLoading={isLoading}
            isError={isError}
          />

          <EscrowOverview
            amount={escrow?.currentlyHeld ?? 0}
            activeEscrows={escrow?.numberOfActiveEscrows ?? 0}
            isLoading={isLoading}
            isError={isError}
          />

          <ProviderTransactions />

          <ProviderWithdrawHistory />
        </div>
      </div>

      <ProviderWithdrawalModal
        open={withdrawalOpen}
        availableBalance={availableBalance}
        onClose={() => setWithdrawalOpen(false)}
      />
    </main>
  );
}
