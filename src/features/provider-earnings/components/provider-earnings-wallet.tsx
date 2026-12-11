"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  Eye,
  EyeOff,
  LockKeyhole,
  RefreshCw,
  Wallet,
} from "lucide-react";

type ProviderEarningsWalletProps = {
  availableBalance: number;
  pendingBalance: number;
  reservedBalance: number;
  releasedToWallet: number;
  hideBalance?: boolean;
  onToggleBalance?: () => void;
  onWithdraw?: () => void;
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
};

const currency = new Intl.NumberFormat("en-NG", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function ProviderEarningsWallet({
  availableBalance,
  pendingBalance,
  reservedBalance,
  releasedToWallet,
  hideBalance = false,
  onToggleBalance,
  onWithdraw,
  isLoading = false,
  isError = false,
  onRetry,
}: ProviderEarningsWalletProps) {
  const [locallyHidden, setLocallyHidden] = useState(false);

  const balanceHidden = onToggleBalance ? hideBalance : locallyHidden;

  const toggleBalance = () => {
    if (onToggleBalance) {
      onToggleBalance();
      return;
    }

    setLocallyHidden((current) => !current);
  };

  const formatBalance = (amount: number) =>
    balanceHidden ? "••••••••" : `₦${currency.format(amount)}`;

  const secondaryBalances = [
    {
      label: "Pending",
      value: pendingBalance,
      icon: Clock3,
      iconClass: "bg-[#193943] text-[#A4C9D2]",
    },
    {
      label: "Reserved",
      value: reservedBalance,
      icon: LockKeyhole,
      iconClass: "bg-[#383525] text-[#D0BE8D]",
    },
  ];

  return (
    <section className="relative overflow-hidden rounded-[27px] border border-[#1D5141] bg-[linear-gradient(145deg,#103D30_0%,#0C3026_52%,#09271F_100%)] p-5 shadow-[0_16px_40px_rgba(0,0,0,0.16)]">
      <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-[#82C5A0]/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-white/[0.08]" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#194333] text-[#A5D0B5]">
              <Wallet size={17} />
            </span>

            <div>
              <p className="text-[12px] font-medium text-[#C2D8CA]">
                Available balance
              </p>
              <p className="mt-0.5 text-[10px] text-[#86A99A]">
                Ready for withdrawal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleBalance}
            aria-label={balanceHidden ? "Show balance" : "Hide balance"}
            aria-pressed={balanceHidden}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.045] text-[#B7D1C3] transition hover:bg-white/[0.08]"
          >
            {balanceHidden ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        <div className="mt-5 min-h-[43px]">
          {isLoading ? (
            <div className="h-8 w-40 animate-pulse rounded-lg bg-white/[0.09]" />
          ) : isError ? (
            <p className="text-[23px] font-bold text-[#E0EAE2]">Unavailable</p>
          ) : (
            <h2 className="break-words text-[clamp(1.85rem,8vw,2.4rem)] font-bold leading-tight tracking-[-0.055em] text-[#F2F6F1]">
              {formatBalance(availableBalance)}
            </h2>
          )}
        </div>

        {isError ? (
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-[11px] text-[#D6A6A0]">
              Unable to retrieve your wallet balance.
            </p>

            <button
              type="button"
              onClick={onRetry}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#B9D8C5]"
            >
              <RefreshCw size={13} />
              Retry
            </button>
          </div>
        ) : (
          <p className="mt-1.5 text-[11px] text-[#9AB9A8]">
            Pending and reserved funds are not included.
          </p>
        )}

        <button
          type="button"
          onClick={onWithdraw}
          disabled={isLoading || isError || availableBalance < 0.01}
          className="mt-5 flex h-[49px] w-full items-center justify-center gap-2 rounded-[15px] border border-[#438365] bg-[#1A6045] text-[13px] font-semibold text-[#E7F3E9] transition hover:bg-[#216F50] active:scale-[0.99] disabled:cursor-not-allowed disabled:border-white/[0.06] disabled:bg-white/[0.045] disabled:text-[#789083]"
        >
          <ArrowUpRight size={17} />
          Withdraw funds
        </button>

        <div className="my-5 h-px bg-white/[0.09]" />

        <div className="grid grid-cols-2 gap-3">
          {secondaryBalances.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-[17px] border border-white/[0.055] bg-[#061F19]/40 p-3"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${item.iconClass}`}
                  >
                    <Icon size={15} />
                  </span>

                  <span className="text-[11px] font-medium text-[#A9C2B4]">
                    {item.label}
                  </span>
                </div>

                <p className="mt-3 break-words text-[13px] font-semibold text-[#E3ECE5]">
                  {isLoading || isError ? "—" : formatBalance(item.value)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 rounded-[15px] border border-white/[0.045] bg-white/[0.025] px-3 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#193D30] text-[#A0C9AD]">
              <ArrowUpRight size={15} />
            </span>

            <span className="text-[11px] text-[#A9C0B3]">
              Released to wallet
            </span>
          </div>

          <span className="text-[12px] font-semibold text-[#DDE9DF]">
            {isLoading || isError ? "—" : formatBalance(releasedToWallet)}
          </span>
        </div>
      </div>
    </section>
  );
}
