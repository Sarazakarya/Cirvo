"use client";

import { useTranslations } from "next-intl";
import { Download, UserPlus } from "@/assets/icons/icons";
import { Button } from "@/components/ui/button";
import InviteMembersDialog from "../../members/organisms/InviteMembersDialog";
import { useMembers } from "../../members/hooks/useMembers";

interface Props {
  orgId: string;
  onExport: () => void;
}

const StudentsActions = ({ orgId, onExport }: Props) => {
  const t = useTranslations("dashboard.students");
  const { dialogOpen, setDialogOpen, handleInvite } = useMembers(orgId);

  return (
    <div className="flex items-center gap-2.5">
      <Button
        type="button"
        onClick={() => setDialogOpen(true)}
        className="h-9 rounded-lg px-4 text-xs"
      >
        <UserPlus className="size-4" />
        {t("inviteStudents")}
      </Button>

      <Button
        type="button"
        variant="outline"
        onClick={onExport}
        className="h-9 rounded-lg px-4 text-xs"
      >
        <Download className="size-4" />
        {t("csvExport")}
      </Button>

      <InviteMembersDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleInvite}
      />
    </div>
  );
};

export default StudentsActions;
