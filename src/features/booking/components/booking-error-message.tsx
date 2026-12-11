import { AlertCircle, X } from "lucide-react";

type Props = {
  message: string;
  onDismiss?: () => void;
};

export default function BookingErrorMessage({ message, onDismiss }: Props) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/10 p-4"
    >
      <AlertCircle size={19} className="mt-0.5 shrink-0 text-red-300" />

      <p className="flex-1 text-sm leading-6 text-red-200">{message}</p>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
          className="rounded-lg p-1 text-red-300 hover:bg-red-400/10"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
