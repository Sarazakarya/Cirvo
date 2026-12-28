"use client";

import { useState } from "react";
import { Plus, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import AddMemberDialog from "../molecules/AddMemberDialog";

interface Props {
  count: number;
  onInvite: () => void;
}

export default function MembersHeader({ count, onInvite }: Props) {
  const t = useTranslations("dashboard.members");
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="space-y-1">
        <Title size="2xl" as="h1">
          {t("title")}
        </Title>
        <Text size="sm" variant="secondary">
          {t("description", { count })}
        </Text>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() => setAddOpen(true)}
          className="gap-2"
        >
          <Plus className="size-4" />
          {t("add.button")}
        </Button>

        <Button
          onClick={onInvite}
          className="gap-2 bg-gradient-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-white hover:opacity-90"
        >
          <UserPlus className="size-4" />
          {t("inviteButton")}
        </Button>
      </div>

      <AddMemberDialog open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
