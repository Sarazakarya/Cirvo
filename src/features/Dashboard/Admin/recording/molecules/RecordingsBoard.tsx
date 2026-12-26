"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/core/ui-states";
import useRecordingsBoard from "../hooks/useRecordingsBoard";
import DriveConnectionCard from "../molecules/DriveConnectionCard";
import ConnectDriveDialog from "./ConnectDriveDialog";
import DisconnectDriveDialog from "./DisconnectDriveDialog";
import RecordingsTable from "./RecordingsTable";

interface Props {
  orgId: string;
  isAdmin: boolean;
}

const RecordingsBoard = ({ orgId, isAdmin }: Props) => {
  const board = useRecordingsBoard(orgId, isAdmin);

  if (board.isPending) return <Skeleton className="h-96 w-full" />;
  if (board.isError) return <ErrorState />;

  return (
    <div className="space-y-4">
      {isAdmin && (
        <DriveConnectionCard
          isConnected={board.driveConnected}
          account={board.account}
          onDisconnect={() => board.setDisconnectOpen(true)}
          onConnect={() => board.setConnectOpen(true)}
          onChangeFolder={() => board.setConnectOpen(true)}
        />
      )}

      <RecordingsTable
        recordings={board.recordings}
        onRetry={isAdmin ? board.retryUpload : undefined}
      />

      <DisconnectDriveDialog
        open={board.disconnectOpen}
        onOpenChange={board.setDisconnectOpen}
        onConfirm={board.disconnectDrive}
      />

      {board.connectOpen && (
        <ConnectDriveDialog
          defaultName={board.account.folder || "Cirvo Recordings"}
          isSubmitting={board.isConnecting}
          onClose={() => board.setConnectOpen(false)}
          onConfirm={board.connectDrive}
        />
      )}
    </div>
  );
};

export default RecordingsBoard;
