"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Control } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";
import PreferenceToggleRow from "./PreferenceToggleRow";
import { securityToggles } from "../data/preferencesToggles";
import { PreferencesFormInput } from "../schemas/preferencesSchema";

const links = [
  { key: "dailyEmail", href: "/admin/reports" },
  { key: "account", href: "/admin/preferences/account" },
  { key: "auditLog", href: "/admin/audit-log" },
] as const;

const AppearanceSecurityCard = ({
  control,
}: {
  control: Control<PreferencesFormInput>;
}) => {
  const t = useTranslations("dashboard.preferences");

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("security.title")}
        </Title>

        <div className="mt-4 divide-y divide-border">
          {securityToggles.map((item) => (
            <PreferenceToggleRow
              key={item.key}
              control={control}
              name={item.key}
              label={t(`security.toggles.${item.key}.label`)}
              description={t(`security.toggles.${item.key}.desc`)}
            />
          ))}

          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="flex items-center justify-between gap-3 py-3"
            >
              <span>
                <span className="ds-text-sm ds-text-primary block">
                  {t(`links.${link.key}.label`)}
                </span>
                <span className="ds-text-xs ds-text-secondary block">
                  {t(`links.${link.key}.desc`)}
                </span>
              </span>
              <span className="ds-text-secondary rtl:rotate-180">›</span>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AppearanceSecurityCard;
