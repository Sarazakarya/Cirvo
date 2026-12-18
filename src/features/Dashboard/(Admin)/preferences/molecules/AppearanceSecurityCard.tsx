"use client";
import { useTranslations } from "next-intl";
import { Control } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import PreferenceToggleRow from "./PreferenceToggleRow";
import { securityToggles } from "../data/preferencesToggles";
import { PreferencesFormInput } from "../schemas/preferencesSchema";

interface Props {
  control: Control<PreferencesFormInput>;
}

const AppearanceSecurityCard = ({ control }: Props) => {
  const t = useTranslations("dashboard.preferences");

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("security.title")}
        </Title>

        <div className="mt-4 divide-y divide-border">
          {securityToggles.map((item) => (
            <div key={item.key} className="first:pt-2 last:pb-0">
              <PreferenceToggleRow
                control={control}
                name={item.key}
                label={t(`security.toggles.${item.key}.label`)}
                description={
                  item.hasDesc
                    ? t(`security.toggles.${item.key}.desc`)
                    : undefined
                }
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AppearanceSecurityCard;
