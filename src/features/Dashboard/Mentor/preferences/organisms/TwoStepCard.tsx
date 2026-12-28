"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useTwoStep } from "../hooks/useTwoStep";
import SectionCard from "../molecules/SectionCard";

const TwoStepCard = ({ required }: { required: boolean }) => {
  const t = useTranslations("dashboard.mentorPreferences");
  const s = useTwoStep();
  const locked = required && s.enabled;

  return (
    <SectionCard title={t("security")}>
      {s.isError ? (
        <p className="ds-text-sm ds-text-secondary">{t("error")}</p>
      ) : (
        <>
          <p className="ds-text-sm ds-text-primary">
            {t("twoStep")}: {t(s.enabled ? "on" : "off")}
          </p>

          {locked ? (
            <p className="ds-text-sm ds-text-secondary">{t("locked")}</p>
          ) : (
            <>
              <Input
                type="password"
                autoComplete="current-password"
                value={s.password}
                onChange={(e) => s.setPassword(e.target.value)}
                placeholder={t("password")}
              />
              <Button
                type="button"
                disabled={!s.password || s.isSaving || s.isLoading}
                onClick={s.toggle}
              >
                {t(s.enabled ? "turnOff" : "turnOn")}
              </Button>
            </>
          )}
        </>
      )}
    </SectionCard>
  );
};

export default TwoStepCard;
