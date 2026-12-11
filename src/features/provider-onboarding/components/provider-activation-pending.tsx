"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { useProviderActivation } from "../hooks/use-provider-activation";

export default function ProviderActivationPending() {
  const router = useRouter();

  const {
    isChecking,
    isActivated,
    attempts,
    error,
    checkActivation,
    automaticChecksExhausted,
  } = useProviderActivation();

  useEffect(() => {
    if (isActivated) {
      router.replace("/providers/dashboard");
      router.refresh();
    }
  }, [isActivated, router]);

  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-[75vh] w-full items-center justify-center px-5 py-10"
    >
      <section className="w-full max-w-md rounded-3xl border border-emerald-400/15 bg-[#071C17] p-6 text-center shadow-2xl shadow-black/20 sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/20 bg-emerald-400/10 text-emerald-400">
          {isActivated ? (
            <CheckCircle2 size={30} />
          ) : (
            <BriefcaseBusiness size={30} />
          )}
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Provider registration
        </p>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">
          {isActivated
            ? "Your provider workspace is ready"
            : "Your profile has been submitted"}
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          {isActivated
            ? "Your provider access has been confirmed. Taking you to your workspace."
            : "We're completing the final account activation step. This usually takes a short moment."}
        </p>

        <div className="mt-7 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 text-left">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="shrink-0 text-emerald-400" size={19} />
            <div>
              <p className="text-sm font-semibold text-white">
                Provider profile created
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Your professional details have been submitted.
              </p>
            </div>
          </div>

          <div className="my-4 ml-[9px] h-7 border-l border-dashed border-emerald-400/30" />

          <div className="flex items-center gap-3">
            {isActivated ? (
              <CheckCircle2 className="shrink-0 text-emerald-400" size={19} />
            ) : isChecking ? (
              <Loader2
                className="shrink-0 animate-spin text-emerald-400"
                size={19}
              />
            ) : (
              <Clock3 className="shrink-0 text-amber-400" size={19} />
            )}

            <div>
              <p className="text-sm font-semibold text-white">
                Account access activation
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Confirming your provider access with Provia.
              </p>
            </div>
          </div>
        </div>

        {error && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/[0.07] p-3 text-left text-xs leading-5 text-amber-200"
          >
            {error}
          </p>
        )}

        <div className="mt-6">
          {isActivated ? (
            <div className="flex items-center justify-center gap-2 text-sm font-medium text-emerald-400">
              <ShieldCheck size={18} />
              Activation confirmed
              <ArrowRight size={16} />
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => void checkActivation()}
                disabled={isChecking}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 text-sm font-bold text-[#03140f] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isChecking ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <RefreshCw size={17} />
                )}
                {isChecking ? "Checking activation..." : "Check activation"}
              </button>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                {automaticChecksExhausted
                  ? "Automatic checks have paused. You can check again whenever you're ready."
                  : `You can stay on this screen while we check. Checks made: ${attempts}.`}
              </p>
            </>
          )}
        </div>
      </section>
    </motion.main>
  );
}
