"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type AuthBackButtonProps = {
  fallback?: string;
};

export function AuthBackButton({ fallback = "/" }: AuthBackButtonProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) {
          router.back();
        } else {
          router.push(fallback);
        }
      }}
      aria-label="Go back"
      className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
    >
      <ArrowLeft size={22} />
    </button>
  );
}
