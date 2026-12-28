"use client";
// members/molecules/MemberActions.tsx
import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import apiClient from "@/services/ApiClient";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import type { Member } from "../types/member";

type Action = "mentor" | "student" | "suspended" | "active" | "signOut";

export default function MemberActions({ member }: { member: Member }) {
  const t = useTranslations("dashboard.members.actions");
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const me = useApiQuery({
    queryKey: ["account"],
    queryFn: () =>
      apiClient.get<{
        data: { memberships: { organization: { id: string } }[] };
      }>("/me"),
  });
  const orgId = me.data?.data.memberships[0]?.organization.id;

  const update = useApiMutation<Action, unknown>({
    mutationFn: (action) => {
      const url = `/orgs/${orgId}/members/${member.id}`;

      if (action === "signOut") {
        return apiClient.post(`${url}/revoke-sessions`);
      }
      if (action === "mentor" || action === "student") {
        return apiClient.put(url, { role: action });
      }
      return apiClient.put(url, { status: action });
    },
    options: {
      onSuccess: () => {
        showAlert("success", t("success"));
        void queryClient.invalidateQueries({ queryKey: ["members", orgId] });
      },
      onError: (error) =>
        showAlert(
          "error",
          (isAxiosError(error) && error.response?.data?.message) || t("error"),
        ),
    },
  });

  return (
    <select
      aria-label={t("label")}
      value=""
      disabled={!orgId || update.isPending}
      onChange={(e) => {
        const action = e.target.value as Action;
        if (window.confirm(`${t(action)} - ${member.name}?`)) {
          update.mutate(action);
        }
      }}
      className="cursor-pointer rounded-lg border border-border bg-background px-2 py-1 text-xs"
    >
      <option value="" disabled>
        {t("label")}
      </option>
      {member.role === "student" ? (
        <option value="mentor">{t("mentor")}</option>
      ) : (
        <option value="student">{t("student")}</option>
      )}
      {member.status === "inactive" ? (
        <option value="active">{t("active")}</option>
      ) : (
        <option value="suspended">{t("suspended")}</option>
      )}
      <option value="signOut">{t("signOut")}</option>
    </select>
  );
}
