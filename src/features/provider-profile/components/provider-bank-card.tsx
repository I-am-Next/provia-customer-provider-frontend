"use client";

import { Landmark, ShieldCheck, Wallet } from "lucide-react";
import Link from "next/link";

export default function ProviderBankCard() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-emerald-400">Payments</p>
          <h2 className="mt-2 text-2xl font-black text-white">Bank Details</h2>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-400">
          <Landmark size={22} />
        </div>
      </div>

      <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck size={20} className="text-emerald-400" />

          <p className="font-semibold text-white">Bank account not connected</p>
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Bank payout account management is not currently available. Your
          earnings are tracked in your Provia wallet.
        </p>
      </div>

      <Link
        href="/providers/earnings"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 py-4 font-semibold text-slate-950 transition hover:bg-emerald-300"
      >
        <Wallet size={18} />
        View Wallet
      </Link>

      <p className="mt-4 text-center text-xs leading-5 text-slate-500">
        Bank account setup will become available when payout management is
        supported.
      </p>
    </section>
  );
}
