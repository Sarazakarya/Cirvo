"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import * as api from "../api/accountApi";
import { getOrganization } from "@/features/Dashboard/Admin/preferences/api/preferences";

const useAccountPreferences = ({ orgId }: { orgId: string }) => {
  const { showAlert } = useAlert();
  const { resolvedTheme, setTheme } = useTheme();

  const [password, setPassword] = useState("");
  const [askPassword, setAskPassword] = useState(false);
  const [showDevices, setShowDevices] = useState(false);

  const account = useApiQuery({
    queryKey: ["account"],
    queryFn: api.getAccount,
  });

  const organization = useApiQuery({
    queryKey: ["organization", orgId],
    queryFn: () => getOrganization(orgId),
  });

  const calendar = useApiQuery({
    queryKey: ["calendar", orgId],
    queryFn: () => api.getCalendar(orgId),
  });

  const devices = useApiQuery({
    queryKey: ["devices"],
    queryFn: api.getDevices,
  });

  const onError = (error: Error) => {
    showAlert("error", error.message);
  };

  const user = account.data?.data;
  const org = organization.data?.data;

  const twoStep = useApiMutation<void, unknown>({
    mutationFn: () =>
      api.patchTwoStep({
        two_factor_enabled: !user?.two_factor_enabled,
        password,
      }),
    options: {
      onSuccess: () => {
        setPassword("");
        setAskPassword(false);
        void account.refetch();
      },
      onError,
    },
  });

  const signOut = useApiMutation<string, unknown>({
    mutationFn: (id) => api.deleteDevice(id),
    options: {
      onSuccess: () => void devices.refetch(),
      onError,
    },
  });

  const connect = useApiMutation<void, { data: { authorization_url: string } }>(
    {
      mutationFn: () => api.connectCalendar(orgId, window.location.pathname),
      options: {
        onSuccess: (res) => {
          window.location.assign(res.data.authorization_url);
        },
        onError: () => {
          showAlert("error", "Failed to connect");
        },
      },
    },
  );
  const disconnect = useApiMutation<void, unknown>({
    mutationFn: () => api.deleteCalendar(orgId),
    options: {
      onSuccess: () => void calendar.refetch(),
      onError,
    },
  });

  const connected = calendar.data?.data.state === "connected";

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  const handleTwoStepToggle = () => {
    setAskPassword((prev) => !prev);
  };

  const handleTwoStepConfirm = () => {
    twoStep.mutate();
  };

  const handleCalendar = () => {
    if (connected) {
      disconnect.mutate();
      return;
    }

    connect.mutate();
  };

  return {
    user,
    org,
    connected,
    devices: devices.data?.data ?? [],

    password,
    setPassword,
    askPassword,
    setAskPassword,
    showDevices,
    setShowDevices,

    resolvedTheme,
    toggleTheme,

    handleTwoStepToggle,
    handleTwoStepConfirm,
    handleCalendar,
    handleSignOut: signOut.mutate,

    isLoading: account.isPending || organization.isPending,
    isError: account.isError || organization.isError,

    isTwoStepPending: twoStep.isPending,
    isSignOutPending: signOut.isPending,
    isCalendarPending: connect.isPending || disconnect.isPending,

    refetchDevices: devices.refetch,
    refetchCalendar: calendar.refetch,
  };
};

export default useAccountPreferences;
