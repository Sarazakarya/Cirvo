"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { EmptyState, ErrorState } from "@/core/ui-states";
import { useOffice, useOffices } from "../hooks/useOffice";
import RoomMeeting from "../organisms/RoomMeeting";
import VirtualOfficeHeader from "../organisms/VirtualOfficeHeader";
import VirtualOfficeSkeleton from "../organisms/VirtualSkelton";

import { useVisibleRooms } from "../hooks/useVisibleRooms";
import OfficeStage from "../organisms/OfficeStage";

interface Props {
  orgId: string;
  workspace: string;
  canInvite: boolean;
}

const VirtualOfficeTemplate = ({ orgId, workspace, canInvite }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const roomId = useSearchParams().get("room");

  const offices = useOffices(orgId);
  const officeId = offices.data?.data[0]?.id;
  const details = useOffice(orgId, officeId);

  const office = details.data?.data;
  const rooms = useVisibleRooms(orgId, officeId, office?.rooms ?? []);
  const isError = offices.isError || details.isError;
  const isPending = offices.isPending || (!!officeId && details.isPending);

  const joinRoom = (id: string) => router.push(`${pathname}?room=${id}`);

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
      ) : roomId ? (
        <RoomMeeting
          orgId={orgId}
          officeId={office.id}
          roomId={roomId}
          onLeave={() => router.push(pathname)}
        />
      ) : (
        <>
          <OfficeStage office={{ ...office, rooms }} onJoinRoom={joinRoom} />

          <ul className="flex flex-wrap gap-2">
            {rooms.map((room) => (
              <li key={room.id}>
                <button
                  type="button"
                  onClick={() => joinRoom(room.id)}
                  className="ds-bg-card ds-text-sm ds-text-primary cursor-pointer rounded-lg border border-border px-3 py-2"
                >
                  {room.name}
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default VirtualOfficeTemplate;
