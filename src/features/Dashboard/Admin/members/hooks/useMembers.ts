"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import type { InviteMembersValues, Member } from "../types/member";
import { getMembers, inviteMember, type ApiMember } from "../api/members";

type ValidationErrorResponse = ApiErrorResponse & {
  errors?: Record<string, string[]>;
};

const getApiErrorMessage = (error: unknown): string | undefined => {
  if (!isAxiosError<ValidationErrorResponse>(error)) return undefined;
  const data = error.response?.data;
  const firstFieldError = data?.errors
    ? Object.values(data.errors).flat()[0]
    : undefined;
  return firstFieldError ?? data?.message;
};

const STATUS: Record<ApiMember["status"], Member["status"]> = {
  invited: "pending",
  active: "active",
  suspended: "inactive",
  deactivated: "inactive",
};

const toMember = (m: ApiMember): Member => ({
  id: m.id,
  name: m.user.name,
  phone: m.user.phone,
  team: m.teams?.map((team) => team.name).join(", ") || "—",
  role: m.role as Member["role"],
  availability: "offline",
  status: STATUS[m.status],
  initials: m.user.name.trim().slice(0, 2).toUpperCase(),
  color: "bg-purple-100 text-purple-700",
});

export function useMembers(orgId: string) {
  const t = useTranslations("dashboard.members");
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const [dialogOpen, setDialogOpen] = useState(false);

  const query = useQuery({
    queryKey: ["members", orgId],
    queryFn: () => getMembers(orgId),
    enabled: !!orgId,
  });

  const members = (query.data?.data ?? [])
    .filter((m) => m.role !== "admin")
    .map(toMember);

  const { mutate: invite, isPending: isInviting } = useApiMutation<
    InviteMembersValues,
    { sent: number; failed: number; errorMessage?: string }
  >({
    mutationFn: async (values) => {
      const results = await Promise.allSettled(
        values.phones.map((phone) =>
          inviteMember(orgId, {
            name: phone,
            phone,
            role: values.role,
          }),
        ),
      );

      const rejected = results.find(
        (result): result is PromiseRejectedResult =>
          result.status === "rejected",
      );

      return {
        sent: results.filter((result) => result.status === "fulfilled").length,
        failed: results.filter((result) => result.status === "rejected").length,
        errorMessage: rejected
          ? getApiErrorMessage(rejected.reason)
          : undefined,
      };
    },
    options: {
      onSuccess: async ({ sent, failed, errorMessage }) => {
        await queryClient.invalidateQueries({
          queryKey: ["members", orgId],
        });

        if (failed > 0) {
          showAlert(
            "error",
            errorMessage ??
              `Failed to invite ${failed} out of ${sent + failed} members`,
          );
          return;
        }

        setDialogOpen(false);
        showAlert("success", t("invite.success", { count: sent }));
      },
      onError: (error) => {
        showAlert("error", getApiErrorMessage(error) ?? t("invite.error"));
      },
    },
  });

  const handleInvite = (values: InviteMembersValues) => {
    invite(values);
  };

  const handleResend = () => {
    showAlert("error", "Resending invitations is not available yet");
  };

  return {
    members,
    isPending: query.isPending,
    isInviting,
    isError: query.isError,
    refetch: query.refetch,
    dialogOpen,
    setDialogOpen,
    handleInvite,
    handleResend,
  };
}
