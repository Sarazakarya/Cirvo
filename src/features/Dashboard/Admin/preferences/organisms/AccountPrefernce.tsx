"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Title from "@/shared/components/atoms/Title";
import { useAccountPreferences } from "../hooks/useAccountPreferences";
import AccountPreferencesSkeleton from "../molecules/AccountPreferencesSkeleton";

interface Props {
  orgId: string;
}

export default function AccountPreferences({ orgId }: Props) {
  const {
    t,
    password,
    setPassword,
    enabled,
    org,
    rules,
    isPending,
    isError,
    isSubmitting,
    handleTwoStep,
  } = useAccountPreferences({ orgId });

  if (isPending) {
    return <AccountPreferencesSkeleton />;
  }

  if (isError || !org) {
    return <p className="ds-text-secondary">{t("error")}</p>;
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-2">
      <Card className="ds-bg-card rounded-2xl border-border">
        <CardContent className="space-y-3 p-6">
          <Title as="h2" size="sm" variant="primary">
            {t("security")}
          </Title>

          <p className="ds-text-sm ds-text-primary">
            {t("twoStep")}: {t(enabled ? "on" : "off")}
          </p>

          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t("password")}
          />

          <Button
            type="button"
            disabled={!password || isSubmitting}
            onClick={handleTwoStep}
          >
            {t(enabled ? "turnOff" : "turnOn")}
          </Button>
        </CardContent>
      </Card>

      <Card className="ds-bg-card rounded-2xl border-border">
        <CardContent className="p-6">
          <Title as="h2" size="sm" variant="primary">
            {t("rulesTitle", { name: org.name })}
          </Title>

          <dl className="mt-3 divide-y divide-border">
            {rules.map(([key, value]) => (
              <div key={key} className="flex justify-between gap-3 py-3">
                <dt className="ds-text-sm ds-text-primary">{t(key)}</dt>

                <dd className="ds-text-sm ds-text-secondary">{value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
