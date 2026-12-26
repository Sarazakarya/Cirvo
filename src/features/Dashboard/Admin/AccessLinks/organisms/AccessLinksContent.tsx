"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Plus } from "@/assets/icons/icons";
import { ErrorState } from "@/core/ui-states";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useAccessLinks } from "../hooks/useAccessLinks";
import AccessLinksStats from "../molecules/AccessLinksStats";
import AccessLinksTable from "../molecules/AccessLinksTable";
import CreateAccessLinkDialog from "../molecules/CreateAccessLinkDialog";
import AccessLinksSkeleton from "../molecules/AccessLinksSkeleton";

const AccessLinksContent = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.accessLinks");

  const {
    links,
    rooms,
    stats,
    revokeLink,
    createLink,
    isPending,
    isError,
    refetch,
  } = useAccessLinks(orgId);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  if (isPending) return <AccessLinksSkeleton />;

  if (isError) return <ErrorState onRetry={refetch} />;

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
          className="w-fit gap-2"
        >
          <Plus className="size-4" />
          {t("actions.create")}
        </Button>
      </div>

      <AccessLinksStats stats={stats} />

      <AccessLinksTable links={links} onRevoke={revokeLink} />

      <div className="rounded-xl border border-border bg-white px-4 py-3">
        <Text size="xs" variant="secondary" className="leading-5">
          {t("note")}
        </Text>
      </div>

      <CreateAccessLinkDialog
        open={isCreateOpen}
        rooms={rooms}
        onOpenChange={setIsCreateOpen}
        onCreate={createLink}
      />
    </div>
  );
};

export default AccessLinksContent;
