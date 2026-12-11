import { AlertCircle, CheckCircle2, Clock3, FileQuestion } from "lucide-react";

import type { CredentialVerificationStatus } from "@/api/types/provider";

const statusConfig = {
  NOT_SUBMITTED: {
    label: "Not submitted",
    className: "border-white/10 bg-white/[0.05] text-[#A7B7AE]",
    Icon: FileQuestion,
  },
  PENDING: {
    label: "Under review",
    className: "border-[#65532D] bg-[#332B1D] text-[#D8BF83]",
    Icon: Clock3,
  },
  VERIFIED: {
    label: "Verified",
    className: "border-[#285B45] bg-[#153629] text-[#A9D5B8]",
    Icon: CheckCircle2,
  },
  REJECTED: {
    label: "Rejected",
    className: "border-[#633A36] bg-[#351F1E] text-[#DCA39B]",
    Icon: AlertCircle,
  },
} satisfies Record<
  CredentialVerificationStatus,
  {
    label: string;
    className: string;
    Icon: typeof FileQuestion;
  }
>;

export function CredentialStatus({
  status,
}: {
  status: CredentialVerificationStatus;
}) {
  const config = statusConfig[status];
  const Icon = config.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${config.className}`}
    >
      <Icon size={12} />
      {config.label}
    </span>
  );
}
