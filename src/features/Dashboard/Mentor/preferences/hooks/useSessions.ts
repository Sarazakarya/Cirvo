"use client";

import { useTranslations } from "next-intl";
import { useMutation } from "@tanstack/react-query";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useAlert } from "@/shared/hooks/useAlert";
import {
  deleteOtherSessions,
  deleteSession,
  getSessions,
} from "../api/mentorAccount";

export const useSessions = () => {
  const t = useTranslations("dashboard.mentorPreferences");
  const { showAlert } = useAlert();

  const query = useApiQuery({ queryKey: ["sessions"], queryFn: getSessions });

  const options = {
    onSuccess: () => void query.refetch(),
    onError: () => showAlert("error", t("error")),
  };

  const signOut = useMutation({ mutationFn: deleteSession, ...options });
  const signOutOthers = useMutation({
    mutationFn: deleteOtherSessions,
    ...options,
  });

  return {
    sessions: query.data?.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    isBusy: signOut.isPending || signOutOthers.isPending,
    signOut: (id: string) => signOut.mutate(id),
    signOutOthers: () => signOutOthers.mutate(),
  };
};
