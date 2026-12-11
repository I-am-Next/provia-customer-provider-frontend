"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowUpFromLine, Loader2, X } from "lucide-react";

import { useRequestWithdrawal } from "../hooks/use-request-withdrawal";
import {
  withdrawalSchema,
  type WithdrawalFormValues,
} from "../schemas/withdrawal.schema";

type Props = {
  open: boolean;
  availableBalance: number;
  onClose: () => void;
};

const currency = new Intl.NumberFormat("en-NG", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatNaira(amount: number) {
  return `₦${currency.format(amount)}`;
}

export function ProviderWithdrawalModal({
  open,
  availableBalance,
  onClose,
}: Props) {
  const withdrawalMutation = useRequestWithdrawal();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<WithdrawalFormValues>({
    resolver: zodResolver(withdrawalSchema),
    defaultValues: {
      amount: "",
    },
  });

  useEffect(() => {
    if (!open) {
      reset({ amount: "" });
      withdrawalMutation.reset();
    }
  }, [open, reset]);

  if (!open) return null;

  async function onSubmit(values: WithdrawalFormValues) {
    const amount = Number(values.amount);

    if (amount > availableBalance) {
      setError("amount", {
        type: "manual",
        message: "Insufficient available balance.",
      });
      return;
    }

    try {
      await withdrawalMutation.mutateAsync({ amount });
    } catch {
      // The mutation error is displayed below.
    }
  }

  const isLoading = isSubmitting || withdrawalMutation.isPending;
  const withdrawal = withdrawalMutation.data;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isLoading) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="withdrawal-title"
        className="w-full max-w-md overflow-hidden rounded-[28px] border border-white/10 bg-[#111b29] shadow-2xl"
      >
        <div className="flex items-start justify-between border-b border-white/10 p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              Provider wallet
            </p>

            <h2
              id="withdrawal-title"
              className="mt-2 text-2xl font-bold text-white"
            >
              Withdraw funds
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Request a withdrawal from your available balance.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close withdrawal dialog"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {withdrawal ? (
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15">
                  <ArrowUpFromLine className="h-5 w-5 text-emerald-400" />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Withdrawal request submitted
                  </p>
                  <p className="text-sm text-emerald-300">
                    Status: {withdrawal.status}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-300">
                Your withdrawal request has been recorded. Its status will
                update as it is processed. This confirmation does not mean the
                money has reached your bank account.
              </p>

              <p className="mt-3 text-xs text-slate-400">
                Reference: {withdrawal.withdrawalId}
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-5 w-full rounded-xl bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-sm text-slate-400">Available balance</p>

                <p className="mt-2 text-3xl font-bold text-white">
                  {formatNaira(availableBalance)}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  Only available funds can be withdrawn. Reserved and pending
                  funds are excluded.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label
                    htmlFor="withdrawal-amount"
                    className="mb-2 block text-sm font-semibold text-white"
                  >
                    Amount to withdraw
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                      ₦
                    </span>

                    <input
                      id="withdrawal-amount"
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="0.00"
                      disabled={isLoading}
                      {...register("amount")}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-4 pl-10 pr-4 text-lg font-semibold text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-400/60 disabled:opacity-50"
                    />
                  </div>

                  {errors.amount && (
                    <p className="mt-2 text-sm text-red-400">
                      {errors.amount.message}
                    </p>
                  )}
                </div>

                {withdrawalMutation.isError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
                  >
                    We couldn't submit your withdrawal request. Please check
                    your balance and try again.
                  </div>
                )}

                <div className="rounded-xl bg-amber-500/10 p-4 text-sm leading-6 text-amber-200">
                  Submitting this request reserves the amount in your wallet.
                  The request may remain pending or processing before it is
                  completed.
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isLoading}
                    className="flex-1 rounded-xl border border-white/10 px-4 py-3 font-semibold text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading || availableBalance < 0.01}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <ArrowUpFromLine className="h-4 w-4" />
                        Confirm withdrawal
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
