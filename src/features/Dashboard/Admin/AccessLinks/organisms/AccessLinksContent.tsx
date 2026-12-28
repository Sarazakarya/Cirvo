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
import AccessLinkCreatedDialog from "../molecules/AccessLinkCreatedDialog";
import AccessLinksSkeleton from "../molecules/AccessLinksSkeleton";
import type { CreateAccessLinkValues } from "../types/ccessLink.types";

const AccessLinksContent = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.accessLinks");

  const {
    links,
    rooms,
    stats,
    revokeLink,
    createLink,
    generatedLink,
    closeGeneratedLink,
    isCreating,
    isPending,
    isError,
    refetch,
  } = useAccessLinks(orgId);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const handleCreate = (values: CreateAccessLinkValues) => {
    createLink(values, () => {
      setIsCreateOpen(false);
    });
  };

  if (isPending) return <AccessLinksSkeleton />;

  if (isError) return <ErrorState onRetry={refetch} />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <Title>{t("title")}</Title>
          <Text>{t("description")}</Text>
        </div>

        <Button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="gap-2"
        >
          <Plus className="size-4" />
          {t("create")}
        </Button>
      </div>

      <AccessLinksStats stats={stats} />

      <AccessLinksTable links={links} onRevoke={revokeLink} />

      <CreateAccessLinkDialog
        open={isCreateOpen}
        rooms={rooms}
        isCreating={isCreating}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreate}
      />

      <AccessLinkCreatedDialog
        url={generatedLink}
        onClose={closeGeneratedLink}
      />
    </div>
  );
};

export default AccessLinksContent;
