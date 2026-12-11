"use client";

import { Check } from "lucide-react";

const STEPS = ["Job details", "Schedule", "Location", "Review"];

type Props = {
  currentStep: number;
};

export default function BookingStepper({ currentStep }: Props) {
  return (
    <nav
      aria-label="Booking progress"
      className="rounded-2xl border border-[#174735] bg-[#061E17] px-3 py-4 sm:px-5"
    >
      <ol className="grid grid-cols-4 gap-2 sm:gap-4">
        {STEPS.map((step, index) => {
          const number = index + 1;
          const completed = number < currentStep;
          const active = number === currentStep;

          return (
            <li key={step} className="min-w-0">
              <div className="flex min-w-0 flex-col items-center gap-2 sm:flex-row">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold sm:h-8 sm:w-8 sm:text-xs ${
                    completed
                      ? "border-[#20D99B] bg-[#20D99B]/10 text-[#20D99B]"
                      : active
                        ? "border-[#20D99B] text-[#8EF2C5]"
                        : "border-[#315D49] text-[#78998A]"
                  }`}
                  aria-current={active ? "step" : undefined}
                >
                  {completed ? <Check size={14} /> : number}
                </span>

                <span
                  className={`truncate text-center text-[9px] font-semibold sm:text-left sm:text-xs ${
                    active
                      ? "text-[#8EF2C5]"
                      : completed
                        ? "text-[#B5D6C3]"
                        : "text-[#78998A]"
                  }`}
                >
                  {step}
                </span>
              </div>

              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    completed || active ? "bg-[#20D99B]" : "bg-transparent"
                  }`}
                />
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
