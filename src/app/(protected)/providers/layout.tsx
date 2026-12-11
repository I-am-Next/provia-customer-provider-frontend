"use client";

import { usePathname } from "next/navigation";

import RoleGuard from "@/shared/guards/role-guard";
import { ROLES } from "@/shared/constants/roles";

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isProviderOnboarding = pathname === "/providers/onboarding";

  return (
    <RoleGuard
      allowedRoles={isProviderOnboarding ? [ROLES.USER] : [ROLES.PROVIDER]}
    >
      {children}
    </RoleGuard>
  );
}
