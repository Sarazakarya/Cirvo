"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import AccessLinkDialog from "./AccessLinkDialog";

interface Props {
  orgId: string;
}

const InviteLinkButton = ({ orgId }: Props) => {
  const t = useTranslations("dashboard.virtualOffice");
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="gradient"
        size="lg"
        onClick={() => setOpen(true)}
      >
        <UserPlus className="size-4" />
        {t("invite")}
      </Button>

      {open && (
        <AccessLinkDialog open={open} onOpenChange={setOpen} orgId={orgId} />
      )}
    </>
  );
};

export default InviteLinkButton;
