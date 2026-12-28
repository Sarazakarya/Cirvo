"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMyData } from "../hooks/useMyData";
import SectionCard from "../molecules/SectionCard";

const MyDataCard = () => {
  const t = useTranslations("dashboard.mentorPreferences");
  const d = useMyData();

  return (
    <SectionCard title={t("myData")}>
      <Button
        type="button"
        variant="outline"
        disabled={d.isExporting}
        onClick={d.exportData}
      >
        {t("export")}
      </Button>

      <p className="ds-text-sm ds-text-secondary">{t("deleteHint")}</p>

      {d.confirming ? (
        <div className="space-y-3">
          <input
            type="text"
            autoComplete="username"
            className="hidden"
            readOnly
            tabIndex={-1}
          />
          <Input
            type="password"
            autoComplete="new-password"
            value={d.password}
            onChange={(e) => d.setPassword(e.target.value)}
            placeholder={t("password")}
          />
          <div className="flex gap-2">
            <Button
              type="button"
              variant="destructive"
              disabled={!d.password || d.isDeleting}
              onClick={d.removeAccount}
            >
              {t("confirmDelete")}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => d.setConfirming(false)}
            >
              {t("cancel")}
            </Button>
          </div>
        </div>
      ) : (
        <Button
          type="button"
          variant="destructive"
          onClick={() => d.setConfirming(true)}
        >
          {t("deleteAccount")}
        </Button>
      )}
    </SectionCard>
  );
};

export default MyDataCard;
