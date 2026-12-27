"use client";
import { LiveKitRoom, VideoConference } from "@livekit/components-react";
import "@livekit/components-styles";
import { ErrorState } from "@/core/ui-states";
import RoomMeetingSkeleton from "../molecules/RoomMeetingSkeleton";
import { useMediaToken } from "../hooks/useMediaToken";
import { RoomMeetingProps } from "../types/officeType";

const RoomMeeting = ({
  orgId,
  officeId,
  roomId,
  onLeave,
}: RoomMeetingProps) => {
  const query = useMediaToken(orgId, officeId, roomId);

  if (query.isPending) return <RoomMeetingSkeleton />;

  if (query.isError) {
    return <ErrorState onRetry={() => void query.refetch()} />;
  }

  const { token, url, sources } = query.data.data;

  return (
    <div className="h-[calc(100dvh-4rem)] min-h-[500px] w-full overflow-hidden rounded-2xl">
      <LiveKitRoom
        token={token}
        serverUrl={url}
        connect
        audio={sources?.includes("microphone") ?? true}
        video={sources?.includes("camera") ?? true}
        onDisconnected={onLeave}
        data-lk-theme="default"
        className="h-full w-full"
      >
        <VideoConference />
      </LiveKitRoom>
    </div>
  );
};

export default RoomMeeting;
