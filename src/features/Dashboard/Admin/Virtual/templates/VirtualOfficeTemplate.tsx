"use client";

import { EmptyState, ErrorState } from "@/core/ui-states";
import { useOffice, useOffices } from "../hooks/useOffice";
import OfficeStage from "../organisms/OfficeStage";
import VirtualOfficeHeader from "../organisms/VirtualOfficeHeader";
import VirtualOfficeSkeleton from "../organisms/VirtualSkelton";

interface Props {
  orgId: string;
  workspace: string;
  canInvite: boolean;
}

const VirtualOfficeTemplate = ({ orgId, workspace, canInvite }: Props) => {
  const offices = useOffices(orgId);
  const officeId = offices.data?.data[0]?.id;
  const details = useOffice(orgId, officeId);

  const office = details.data?.data;
  const isError = offices.isError || details.isError;
  const isPending = offices.isPending || (!!officeId && details.isPending);

  return (
    <div className="space-y-6">
      <VirtualOfficeHeader
        orgId={orgId}
        workspace={workspace}
        canInvite={canInvite}
      />

      {isPending ? (
        <VirtualOfficeSkeleton />
      ) : isError ? (
        <ErrorState />
      ) : !office ? (
        <EmptyState />
      ) : (
        <>
          <OfficeStage />

          <ul className="flex flex-wrap gap-2">
            {office.rooms?.map((room) => (
              <li
                key={room.id}
                className="ds-bg-card ds-text-sm ds-text-primary rounded-lg border border-border px-3 py-2"
              >
                {room.name}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default VirtualOfficeTemplate;
