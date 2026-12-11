"use client";

import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";

type Props = {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onContinue: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  canContinue?: boolean;
};

export default function BookingNavigation({
  currentStep,
  totalSteps,
  onBack,
  onContinue,
  onSubmit,
  isSubmitting = false,
  canContinue = true,
}: Props) {
  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === totalSteps;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#174735] bg-[#03140F]/95 px-4 pb-[calc(10px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[920px] items-center gap-3">
        {!isFirstStep && (
          <button
            type="button"
            onClick={onBack}
            disabled={isSubmitting}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#315D49] px-4 text-xs font-semibold text-[#B5D6C3] transition hover:border-[#20D99B] hover:text-[#8EF2C5] disabled:opacity-50 sm:h-12 sm:px-5 sm:text-sm"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        )}

        <button
          type="button"
          onClick={isLastStep ? onSubmit : onContinue}
          disabled={!canContinue || isSubmitting}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#20D99B]/75 bg-transparent px-4 text-xs font-semibold text-[#8EF2C5] transition hover:border-[#20D99B] hover:bg-[#20D99B]/[0.06] disabled:cursor-not-allowed disabled:opacity-40 sm:h-12 sm:text-sm"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={17} className="animate-spin" />
              Sending request...
            </>
          ) : isLastStep ? (
            "Send booking request"
          ) : (
            <>
              Continue
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
