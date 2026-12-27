"use client";

import { useState } from "react";
import type { getServerUser } from "@/services/session";
import type { OrgStatus } from "../api/platform";
import PlatformHeader from "../molecules/PlatformHeader";
import PlatformSidebar from "../molecules/PlatformSidebar";
import OrganizationList from "./OrganizationList";

interface Props {
  user: NonNullable<Awaited<ReturnType<typeof getServerUser>>>;
}

const PendingOrganizations = ({ user }: Props) => {
  const [page, setPage] = useState<OrgStatus>("pending");

  return (
    <div className="bg-background fixed inset-0 z-40 flex flex-col">
      <PlatformHeader />

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        <PlatformSidebar active={page} user={user} onChange={setPage} />

        <main className="flex min-h-0 w-full min-w-0 flex-1 flex-col gap-6 overflow-y-auto p-4 sm:p-6">
          <OrganizationList status={page} />
        </main>
      </div>
    </div>
  );
};

export default PendingOrganizations;
