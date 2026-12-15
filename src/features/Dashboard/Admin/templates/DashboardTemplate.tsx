import type { ReactNode } from "react";
import DashboardTopbar from "../organisms/DashboardTopbar";
import SidebarContent from "../organisms/SidebarContent";
import { SessionUser } from "../data/session";


const DashboardTemplate = ({ user, children }: { user: SessionUser; children: ReactNode }) => (
  <div className="bg-background flex min-h-screen">
    <aside className="bg-sidebar hidden w-64 shrink-0 border-e border-border lg:block">
      <div className="sticky top-0 h-screen">
        <SidebarContent user={user} />
      </div>
    </aside>

    <div className="flex min-w-0 flex-1 flex-col">
      <DashboardTopbar user={user} />
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  </div>
);

export default DashboardTemplate;
