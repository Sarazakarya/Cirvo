"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useAlert } from "@/shared/hooks/useAlert";
import {
  getAccount,
  patchTwoStep,
} from "@/features/Dashboard/Admin/preferences/api/account";

export const useTwoStep = () => {
  const t = useTranslations("dashboard.mentorPreferences");
  const { showAlert } = useAlert();
  const [password, setPassword] = useState("");

  const account = useApiQuery({ queryKey: ["account"], queryFn: getAccount });
  const enabled = account.data?.data.two_factor_enabled ?? false;

  const toggle = useMutation({
    mutationFn: () =>
      patchTwoStep({ two_factor_enabled: !enabled, password }),
    onSuccess: () => {
      setPassword("");
      void account.refetch();
    },
    onError: () => showAlert("error", t("error")),
  });

  return {
    enabled,
    password,
    setPassword,
    isLoading: account.isPending,
    isError: account.isError,
    isSaving: toggle.isPending,
    toggle: () => toggle.mutate(),
  };
};
