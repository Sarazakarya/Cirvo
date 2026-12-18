import type { ReactNode } from "react";
import DashboardTopbar from "../organisms/DashboardTopbar";
import SidebarContent from "../organisms/SidebarContent";
import { Role, SessionUser } from "../data/session";

const DashboardTemplate = ({
  user,
  role,
  children,
}: {
  user: SessionUser;
  role?: Role;
  children: ReactNode;
}) => (
  <div className="bg-background flex min-h-screen">
    <aside className="bg-sidebar hidden w-64 shrink-0 border-e border-border lg:block">
      <div className="sticky top-0 h-screen">
        <SidebarContent user={user} role={role ?? user.role} />
      </div>
    </aside>

    <div className="flex min-w-0 flex-1 flex-col">
      <DashboardTopbar user={user} />

      <main className="ds-bg min-h-0 flex-1 space-y-7 p-6">{children}</main>
    </div>
  </div>
);

export default DashboardTemplate;
