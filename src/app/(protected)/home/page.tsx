import Home from "@/features/home/home";

import RoleGuard from "@/shared/guards/role-guard";
import { ROLES } from "@/shared/constants/roles";

const CUSTOMER_ROLES = [ROLES.USER];

export default function HomePage() {
  return (
    <RoleGuard allowedRoles={CUSTOMER_ROLES}>
      <Home />
    </RoleGuard>
  );
}
