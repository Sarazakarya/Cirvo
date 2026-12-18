"use client";

import { DRIVE_ACCOUNT } from "../data/recordings";
import useRecordingsBoard from "../hooks/useRecordingsBoard";
import DriveConnectionCard from "../molecules/DriveConnectionCard";
import DisconnectDriveDialog from "./DisconnectDriveDialog";
import RecordingsTable from "./RecordingsTable";

const RecordingsBoard = () => {
  const {
    recordings,
    driveConnected,
    disconnectOpen,
    setDisconnectOpen,
    retryUpload,
    disconnectDrive,
    connectDrive,
  } = useRecordingsBoard();

  return (
    <div className="space-y-4">
      <DriveConnectionCard
        isConnected={driveConnected}
        account={DRIVE_ACCOUNT}
        onDisconnect={() => setDisconnectOpen(true)}
        onConnect={connectDrive}
      />

      <RecordingsTable recordings={recordings} onRetry={retryUpload} />

      <DisconnectDriveDialog
        open={disconnectOpen}
        onOpenChange={setDisconnectOpen}
        onConfirm={disconnectDrive}
      />
    </div>
  );
};

export default RecordingsBoard;
