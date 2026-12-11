"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/auth/auth.store";
import { getRoleHomePath } from "@/lib/auth/role-routing";

import type { Role } from "@/shared/constants/roles";

type RoleGuardProps = {
  children: React.ReactNode;
  allowedRoles: Role[];
};

export default function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const hydrated = useAuthStore((state) => state.hydrated);
  const accessToken = useAuthStore((state) => state.accessToken);

  const hasAccess = Boolean(
    user && allowedRoles.some((role) => user.roles.includes(role)),
  );

  useEffect(() => {
    if (!hydrated || !accessToken || !user) {
      return;
    }

    if (!hasAccess) {
      router.replace(getRoleHomePath(user.roles, user.activeWorkspace));
    }
  }, [hydrated, accessToken, user, hasAccess, router]);

  if (!hydrated || !accessToken || !user || !hasAccess) {
    return null;
  }

  return <>{children}</>;
}
