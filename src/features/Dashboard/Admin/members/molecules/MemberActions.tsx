"use client";

import { useTranslations } from "next-intl";
import { LogOut, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Member } from "../types/member";
import useMemberActions from "../hooks/useMemberActions";

type MemberRole = "mentor" | "student";
type MemberStatus = "active" | "suspended";

const MemberActions = ({ member }: { member: Member }) => {
  const t = useTranslations("dashboard.members.actions");

  const {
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
    isPending,
  } = useMemberActions(member);

  const selectClass =
    "h-10 w-full rounded-lg border border-border bg-background px-3 text-sm";

  return (
    <>
      <div className="flex items-center justify-start gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={openDialog}
          className="gap-2"
        >
          <Pencil className="size-3.5" />
          {t("edit")}
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!orgId || isPending}
          onClick={signOut}
          className="gap-2 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <LogOut className="size-3.5" />
          {t("signOut")}
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="text-start sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{member.name}</DialogTitle>
          </DialogHeader>

          <label className="block space-y-1 text-sm font-medium">
            {t("role")}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as MemberRole)}
              className={selectClass}
            >
              <option value="student">{t("student")}</option>
              <option value="mentor">{t("mentor")}</option>
            </select>
          </label>

          <label className="block space-y-1 text-sm font-medium">
            {t("status")}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as MemberStatus)}
              className={selectClass}
            >
              <option value="active">{t("active")}</option>
              <option value="suspended">{t("suspended")}</option>
            </select>
          </label>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              {t("cancel")}
            </Button>

            <Button
              type="button"
              variant="gradient"
              disabled={!orgId || !hasChanges || isPending}
              onClick={saveChanges}
            >
              {t("save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MemberActions;
