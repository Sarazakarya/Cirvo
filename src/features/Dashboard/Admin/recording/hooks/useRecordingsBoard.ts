"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "@/shared/hooks/useAlert";
import * as api from "../api/recordings";
import { toRecording } from "../utils/recordingMapper";

const useRecordingsBoard = (orgId: string, isAdmin: boolean) => {
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const [disconnectOpen, setDisconnectOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);

  const list = useQuery({
    queryKey: ["recordings", orgId],
    queryFn: () => api.getRecordings(orgId),
    refetchInterval: 5000,
  });

  const drive = useQuery({
    queryKey: ["drive", orgId],
    queryFn: () => api.getDrive(orgId),
    enabled: isAdmin,
  });

  const retry = useMutation({
    mutationFn: (id: string) => api.retryRecording(orgId, id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["recordings", orgId],
      }),
    onError: () => showAlert("error", "Failed to retry recording upload"),
  });

  const connect = useMutation({
    mutationFn: (folderName: string) => api.connectDrive(orgId, folderName),
    onSuccess: (res) => {
      window.location.assign(res.data.authorization_url);
    },
    onError: () => showAlert("error", "Failed to connect Google Drive"),
  });

  const disconnect = useMutation({
    mutationFn: () => api.disconnectDrive(orgId),
    onSuccess: async () => {
      setDisconnectOpen(false);
      await queryClient.invalidateQueries({
        queryKey: ["drive", orgId],
      });
    },
    onError: () => showAlert("error", "Failed to disconnect Google Drive"),
  });

  const info = drive.data?.data;

  return {
    recordings: (list.data?.data ?? []).map(toRecording),

    isPending: list.isPending || (isAdmin && drive.isPending),
    isError: list.isError || (isAdmin && drive.isError),

    driveConnected: info?.state === "connected",

    account: {
      email: info?.account_email ?? "",
      folder: info?.folder_name ?? "",
    },

    disconnectOpen,
    setDisconnectOpen,
    disconnectDrive: () => disconnect.mutate(),

    connectOpen,
    setConnectOpen,
    connectDrive: (folderName: string) => connect.mutate(folderName),

    isConnecting: connect.isPending,
    retryUpload: (id: string) => retry.mutate(id),
  };
};

export default useRecordingsBoard;
