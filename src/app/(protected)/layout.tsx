import type { ReactNode } from "react";

import { AppShell } from "@/components/layout/app-shell";
import AuthGuard from "@/shared/guards/auth-guard";

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <AppShell>{children}</AppShell>
    </AuthGuard>
  );
}
