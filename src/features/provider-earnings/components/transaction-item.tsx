"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CircleDollarSign,
  LockKeyhole,
  RefreshCcw,
  Wallet,
} from "lucide-react";

import type { WalletTransaction } from "@/api/types/wallet";

type TransactionItemProps = {
  transaction: WalletTransaction;
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(amount));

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

const transactionConfig = {
  CREDIT: {
    label: "Wallet credit",
    icon: ArrowDownLeft,
    color: "text-[#65D5A5]",
    background: "bg-[#0B4038]",
    sign: "+",
  },
  RESERVE: {
    label: "Funds reserved",
    icon: LockKeyhole,
    color: "text-[#D6BD7E]",
    background: "bg-[#393623]",
    sign: "-",
  },
  RESERVE_RELEASE: {
    label: "Reserved funds released",
    icon: RefreshCcw,
    color: "text-[#78D5C0]",
    background: "bg-[#103D3B]",
    sign: "+",
  },
  WITHDRAWAL: {
    label: "Withdrawal",
    icon: ArrowUpRight,
    color: "text-[#E7B18B]",
    background: "bg-[#3B2C24]",
    sign: "-",
  },
  REFUND: {
    label: "Refund",
    icon: RefreshCcw,
    color: "text-[#91C9E5]",
    background: "bg-[#173846]",
    sign: "+",
  },
  ADJUSTMENT: {
    label: "Wallet adjustment",
    icon: CircleDollarSign,
    color: "text-[#C1ADEB]",
    background: "bg-[#302744]",
    sign: "",
  },
  MATERIAL_ADVANCE: {
    label: "Materials release",
    icon: BriefcaseBusiness,
    color: "text-[#65D5A5]",
    background: "bg-[#0B4038]",
    sign: "+",
  },
} as const;

export function TransactionItem({ transaction }: TransactionItemProps) {
  const config = transactionConfig[transaction.type] ?? {
    label: "Wallet transaction",
    icon: Wallet,
    color: "text-[#B5C9C1]",
    background: "bg-white/[0.07]",
    sign: "",
  };

  const Icon = config.icon;

  return (
    <div className="flex items-center justify-between gap-3 py-4">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] ${config.background} ${config.color}`}
        >
          <Icon size={18} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-[12px] font-semibold text-[#E5EEEA]">
            {transaction.description || config.label}
          </p>

          <p className="mt-1 text-[10px] text-[#819C9A]">
            {formatDate(transaction.occurredAt)}
          </p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <p className={`text-[12px] font-bold tabular-nums ${config.color}`}>
          {config.sign}
          {formatCurrency(transaction.amount)}
        </p>
        <p className="mt-1 text-[9px] text-[#819C9A]">{config.label}</p>
      </div>
    </div>
  );
}
