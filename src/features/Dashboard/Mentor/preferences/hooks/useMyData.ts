"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { useAlert } from "@/shared/hooks/useAlert";
import { deleteAccount, exportMyData } from "../api/mentorAccount";

export const useMyData = () => {
  const t = useTranslations("dashboard.mentorPreferences");
  const { showAlert } = useAlert();
  const [password, setPassword] = useState("");
  const [confirming, setConfirming] = useState(false);

  const onError = () => showAlert("error", t("error"));

  const download = useMutation({
    mutationFn: exportMyData,
    onSuccess: (data) => {
      const url = URL.createObjectURL(
        new Blob([JSON.stringify(data, null, 2)], {
          type: "application/json",
        }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "my-data.json";
      link.click();
      URL.revokeObjectURL(url);
    },
    onError,
  });

  const remove = useMutation({
    mutationFn: () => deleteAccount(password),
    onSuccess: () => window.location.assign("/"),
    onError,
  });

  return {
    password,
    setPassword,
    confirming,
    setConfirming,
    isExporting: download.isPending,
    isDeleting: remove.isPending,
    exportData: () => download.mutate(),
    removeAccount: () => remove.mutate(),
  };
};
