"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getOrganization } from "../api/preferences";
import { getAccount, patchTwoStep } from "../api/account";

interface Props {
  orgId: string;
}

export const useAccountPreferences = ({ orgId }: Props) => {
  const t = useTranslations("dashboard.preferences.member");
  const { showAlert } = useAlert();

  const [password, setPassword] = useState("");

  const account = useApiQuery({
    queryKey: ["account"],
    queryFn: getAccount,
  });

  const organization = useApiQuery({
    queryKey: ["organization", orgId],
    queryFn: () => getOrganization(orgId),
    options: {
      enabled: Boolean(orgId),
    },
  });

  const enabled = account.data?.data.two_factor_enabled ?? false;
  const org = organization.data?.data;

  const twoStep = useApiMutation<void, unknown>({
    mutationFn: () =>
      patchTwoStep({
        two_factor_enabled: !enabled,
        password,
      }),
    options: {
      onSuccess: () => {
        setPassword("");
        void account.refetch();
      },
      onError: (error) => {
        showAlert("error", error instanceof Error ? error.message : t("error"));
      },
    },
  });

  const rules = org
    ? ([
        ["minimum", `${org.min_attendance_percent}%`],
        ["breaks", t(org.rules.breaks_allowed ? "allowed" : "notAllowed")],
        ["idle", t(org.rules.idle_tracking ? "tracked" : "notTracked")],
        [
          "recordings",
          t(org.rules.recording_consent_notice ? "told" : "notTold"),
        ],
        [
          "twoStep",
          t(org.rules.two_factor_required ? "required" : "yourChoice"),
        ],
      ] as const)
    : [];

  const handleTwoStep = () => {
    twoStep.mutate();
  };

  return {
    t,
    password,
    setPassword,
    enabled,
    org,
    rules,
    isPending: account.isPending || organization.isPending,
    isError: account.isError || organization.isError,
    isSubmitting: twoStep.isPending,
    handleTwoStep,
  };
};
