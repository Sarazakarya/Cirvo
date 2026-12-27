"use client";

import { useTranslations } from "next-intl";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "@/shared/hooks/useAlert";
import {
  changeOrganization,
  getOrganizations,
  type OrgAction,
  type OrgStatus,
} from "../api/platform";
import { isDanger } from "../data/platform";

export default function useOrganizations(status: OrgStatus) {
  const t = useTranslations("platform");
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["platform-organizations", status],
    queryFn: () => getOrganizations(status),
  });

  const change = useMutation({
    mutationFn: (v: { id: string; action: OrgAction; reason?: string }) =>
      changeOrganization(v.id, v.action, v.reason),
    onSuccess: () => {
      showAlert("success", t("success"));
      queryClient.invalidateQueries({ queryKey: ["platform-organizations"] });
    },
    onError: () => showAlert("error", t("failed")),
  });

  const run = (id: string, action: OrgAction) => {
    if (!isDanger(action)) return change.mutate({ id, action });

    const reason = window.prompt(t("reason"))?.trim();
    if (reason) change.mutate({ id, action, reason: reason.slice(0, 500) });
  };

  const list = query.data?.data ?? [];

  return {
    list,
    total: query.data?.meta?.total ?? list.length,
    isPending: query.isPending,
    isError: query.isError,
    isChanging: change.isPending,
    run,
  };
}
