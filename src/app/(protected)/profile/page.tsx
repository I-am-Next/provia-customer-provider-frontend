import CustomerProfile from "@/features/customer-profile/customer-profile";

import RoleGuard from "@/shared/guards/role-guard";
import { ROLES } from "@/shared/constants/roles";

export default function CustomerProfilePage() {
  return (
    <RoleGuard allowedRoles={[ROLES.USER]}>
      <CustomerProfile />
    </RoleGuard>
  );
}
