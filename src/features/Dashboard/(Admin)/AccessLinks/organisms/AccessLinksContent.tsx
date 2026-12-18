"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Plus } from "@/assets/icons/icons";
import { useAccessLinks } from "../hooks/useAccessLinks";
import AccessLinksStats from "../molecules/AccessLinksStats";
import AccessLinksTable from "../molecules/AccessLinksTable";
import CreateAccessLinkDialog from "../molecules/CreateAccessLinkDialog";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const AccessLinksContent = () => {
  const t = useTranslations("dashboard.accessLinks");

  const { links, stats, revokeLink, createLink } = useAccessLinks();

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <Title size="2xl" variant="black">
            {t("title")}
          </Title>

          <Text size="sm" variant="secondary">
            {t("description")}
          </Text>
        </div>

        <Button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="w-fit gap-2 rounded-lg bg-gradient-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] px-4 text-white shadow-sm transition-opacity hover:opacity-90"
        >
          <Plus className="size-4" />
          {t("actions.create")}
        </Button>
      </div>

      <AccessLinksStats stats={stats} />

      <AccessLinksTable links={links} onRevoke={revokeLink} />

      <div className="rounded-xl border border-[#dce8ef] bg-[#edf7fb] px-4 py-3">
        <Text size="xs" variant="secondary" className="leading-5">
          {t("note")}
        </Text>
      </div>

      <CreateAccessLinkDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={createLink}
      />
    </div>
  );
};

export default AccessLinksContent;
