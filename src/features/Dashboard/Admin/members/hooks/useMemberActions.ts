import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { isAxiosError } from "axios";
import apiClient from "@/services/ApiClient";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import type { Member } from "../types/member";

type MemberRole = "mentor" | "student";
type MemberStatus = "active" | "suspended";
type Change =
  | {
      role?: MemberRole;
      status?: MemberStatus;
    }
  | "signOut";

const useMemberActions = (member: Member) => {
  const t = useTranslations("dashboard.members.actions");
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const currentStatus: MemberStatus =
    member.status === "inactive" ? "suspended" : "active";

  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<MemberRole>(member.role as MemberRole);
  const [status, setStatus] = useState<MemberStatus>(currentStatus);

  const me = useApiQuery({
    queryKey: ["account"],
    queryFn: () =>
      apiClient.get<{
        data: { memberships: { organization: { id: string } }[] };
      }>("/me"),
  });

  const orgId = me.data?.data.memberships[0]?.organization.id;

  const update = useApiMutation<Change, unknown>({
    mutationFn: (change) => {
      const url = `/orgs/${orgId}/members/${member.id}`;

      return change === "signOut"
        ? apiClient.post(`${url}/revoke-sessions`)
        : apiClient.put(url, change);
    },
    options: {
      onSuccess: () => {
        showAlert("success", t("success"));

        void queryClient.invalidateQueries({
          queryKey: ["members", orgId],
        });

        setOpen(false);
      },
      onError: (error) =>
        showAlert(
          "error",
          (isAxiosError(error) && error.response?.data?.message) || t("error"),
        ),
    },
  });

  const openDialog = () => {
    setRole(member.role as MemberRole);
    setStatus(currentStatus);
    setOpen(true);
  };

  const hasChanges = role !== member.role || status !== currentStatus;

  const saveChanges = () => {
    update.mutate({
      role: role !== member.role ? role : undefined,
      status: status !== currentStatus ? status : undefined,
    });
  };

  const signOut = () => {
    update.mutate("signOut");
  };

  return {
    open,
    setOpen,
    role,
    setRole,
    status,
    setStatus,
    openDialog,
    saveChanges,
    signOut,
    hasChanges,
    orgId,
    isPending: update.isPending,
  };
};

export default useMemberActions;
