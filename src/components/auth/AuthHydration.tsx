"use client";

import { useAuthStore } from "@/store/auth/auth.store";

export default function AuthHydration({
  children,
}: {
  children: React.ReactNode;
}) {
  const hydrated = useAuthStore((state) => state.hydrated);

  if (!hydrated) {
    return null;
  }

  return <>{children}</>;
}