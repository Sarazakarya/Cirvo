"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { InviteMembersValues, Member } from "../types/member";
import { useAlert } from "@/shared/hooks/useAlert";
import MembersHeader from "./MembersHeader";
import InviteMembersDialog from "./InviteMembersDialog";
import MembersContent from "./MembersContent";
import { INITIAL_MEMBERS } from "../data/members";
export default function MembersPage() {
  const t = useTranslations("dashboard.members");
  const { showAlert } = useAlert();

  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleInvite = (values: InviteMembersValues) => {
    const newMembers: Member[] = values.phones.map((phone, index) => {
      const initials = phone.slice(-2);

      return {
        id: `${Date.now()}-${index}`,
        name: phone,
        phone,
        team: values.team,
        role: values.role,
        availability: "offline",
        status: "pending",
        initials,
        color: "bg-purple-100 text-purple-700",
      };
    });

    setMembers((current) => [...newMembers, ...current]);
    setDialogOpen(false);
    showAlert("success", t("invite.success", { count: newMembers.length }));
  };

  const handleResend = () => {
    showAlert("error", t("invite.resent"));
  };

  return (
    <div className="space-y-7 p-6">
      <MembersHeader
        count={members.length}
        onInvite={() => setDialogOpen(true)}
      />

      <MembersContent members={members} onResend={handleResend} />

      <InviteMembersDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleInvite}
      />
    </div>
  );
}
