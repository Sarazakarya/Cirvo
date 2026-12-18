"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const DangerZoneCard = () => {
  const t = useTranslations("dashboard.preferences");
  const [confirmDelete, setConfirmDelete] = useState(false);

  return (
    <Card className="ds-bg-card rounded-2xl border border-[#f3c6c6] shadow-xs dark:border-[#5c2626]">
      <CardContent className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <Title as="h2" size="sm" variant="primary">
            {t("dangerZone.title")}
          </Title>

          <Text size="xs" variant="primary" className="mt-2 font-medium">
            {t("dangerZone.label")}
          </Text>

          <Text size="xs" variant="secondary" className="mt-0.5">
            {t("dangerZone.desc")}
          </Text>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setConfirmDelete((prev) => !prev)}
          className="h-9 shrink-0 rounded-lg border-[#e5a8a8] px-4 text-xs font-medium text-[#c94a4a] hover:bg-[#fff0f0]"
        >
          {confirmDelete ? t("dangerZone.confirm") : t("dangerZone.button")}
        </Button>
      </CardContent>
    </Card>
  );
};

export default DangerZoneCard;
