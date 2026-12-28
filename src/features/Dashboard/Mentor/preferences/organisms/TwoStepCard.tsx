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
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                s.toggle();
              }}
            >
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
                value={s.password}
                onChange={(e) => s.setPassword(e.target.value)}
                placeholder={t("password")}
              />
              <Button
                type="submit"
                disabled={!s.password || s.isSaving || s.isLoading}
              >
                {t(s.enabled ? "turnOff" : "turnOn")}
              </Button>
            </form>
          )}
        </>
      )}
    </SectionCard>
  );
};

export default TwoStepCard;
