"use client";
import { useState } from "react";
import { INITIAL_RECORDINGS } from "../data/recordings";

const useRecordingsBoard = () => {
  const [recordings, setRecordings] = useState(INITIAL_RECORDINGS);
  const [driveConnected, setDriveConnected] = useState(true);
  const [disconnectOpen, setDisconnectOpen] = useState(false);

  const retryUpload = (id: string) => {
    setRecordings((current) =>
      current.map((recording) =>
        recording.id === id
          ? {
              ...recording,
              status: "uploading",
              progress: 0,
            }
          : recording,
      ),
    );
  };

  const disconnectDrive = () => {
    setDriveConnected(false);
    setDisconnectOpen(false);
  };

  const connectDrive = () => {
    setDriveConnected(true);
  };

  return {
    recordings,
    driveConnected,
    disconnectOpen,
    setDisconnectOpen,
    retryUpload,
    disconnectDrive,
    connectDrive,
  };
};

export default useRecordingsBoard;
