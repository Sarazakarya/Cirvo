"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import type { InviteMembersValues, Member } from "../types/member";
import { getMembers, inviteMember, type ApiMember } from "../api/members";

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
    { sent: number; failed: number }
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

      return {
        sent: results.filter((result) => result.status === "fulfilled").length,
        failed: results.filter((result) => result.status === "rejected").length,
      };
    },
    options: {
      onSuccess: async ({ sent, failed }) => {
        await queryClient.invalidateQueries({
          queryKey: ["members", orgId],
        });

        if (failed > 0) {
          showAlert(
            "error",
            `Failed to invite ${failed} out of ${sent + failed} members`,
          );
          return;
        }

        setDialogOpen(false);
        showAlert("success", t("invite.success", { count: sent }));
      },
      onError: () => {
        showAlert("error", t("invite.error"));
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
