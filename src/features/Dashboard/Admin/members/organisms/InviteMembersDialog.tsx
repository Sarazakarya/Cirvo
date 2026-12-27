"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslations } from "next-intl";
import InviteMembersForm from "../molecules/InviteMembersForm";
import { InviteMembersValues } from "../types/member";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: InviteMembersValues) => void;
  isSubmitting?: boolean;
}

export default function InviteMembersDialog({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
}: Props) {
  const t = useTranslations("dashboard.members.invite");

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!isSubmitting) onOpenChange(value);
      }}
    >
      <DialogContent className="max-w-lg rounded-2xl bg-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            {t("title")}
          </DialogTitle>

          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <InviteMembersForm
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
          isSubmitting={isSubmitting}
        />
      </DialogContent>
    </Dialog>
  );
}
