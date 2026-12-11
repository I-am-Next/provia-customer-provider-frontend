"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/auth/auth.store";

type ProtectedRouteProps = {
  children: React.ReactNode;
};

const useMocks = process.env.NEXT_PUBLIC_USE_MOCKS === "true";

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();

  const accessToken = useAuthStore((state) => state.accessToken);

  useEffect(() => {
    if (!useMocks && !accessToken) {
      router.replace("/login");
    }
  }, [accessToken, router]);

  if (!useMocks && !accessToken) {
    return null;
  }

  return <>{children}</>;
}
