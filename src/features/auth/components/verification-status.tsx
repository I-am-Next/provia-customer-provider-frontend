import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  MailCheck,
} from "lucide-react";

import type { EmailVerificationState } from "@/api/types/verification.types";

type VerificationStatusProps = {
  status: EmailVerificationState["status"];
  message: string | null;
};

export function VerificationStatus({
  status,
  message,
}: VerificationStatusProps) {
  if (status === "idle") {
    return null;
  }

  const configuration = {
    verifying: {
      icon: LoaderCircle,
      iconClass: "animate-spin text-emerald-400",
      containerClass: "border-emerald-400/20 bg-emerald-400/[0.07]",
      textClass: "text-emerald-300",
      title: "Verifying your email",
    },
    success: {
      icon: CheckCircle2,
      iconClass: "text-emerald-400",
      containerClass: "border-emerald-400/20 bg-emerald-400/[0.07]",
      textClass: "text-emerald-300",
      title: "Email verified",
    },
    error: {
      icon: AlertCircle,
      iconClass: "text-red-400",
      containerClass: "border-red-400/20 bg-red-500/[0.08]",
      textClass: "text-red-300",
      title: "Verification unsuccessful",
    },
  }[status];

  const Icon = configuration.icon;

  return (
    <div
      role={status === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`rounded-2xl border p-4 ${configuration.containerClass}`}
    >
      <div className="flex items-start gap-3">
        <Icon
          size={21}
          className={`mt-0.5 shrink-0 ${configuration.iconClass}`}
        />

        <div className="min-w-0">
          <h2 className={`text-sm font-semibold ${configuration.textClass}`}>
            {configuration.title}
          </h2>

          <p className="mt-1.5 break-words text-xs leading-5 text-[#A9BDB2]">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
