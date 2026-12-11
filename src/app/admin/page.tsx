import AuthGuard from "@/shared/guards/auth-guard";
import RoleGuard from "@/shared/guards/role-guard";

import { ROLES } from "@/shared/constants/roles";

export default function AdminPage() {
  return (
    <AuthGuard>
      <RoleGuard allowedRoles={[ROLES.ADMIN]}>
        <div>Admin Dashboard</div>
      </RoleGuard>
    </AuthGuard>
  );
}
