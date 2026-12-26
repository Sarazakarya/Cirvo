"use client";

import { type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Calendar, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useAccountPreferences from "../hooks/useAccountPreferences";
import AccountPreferencesSkeleton from "../molecules/AccountPreferencesSkeleton";

const Card = ({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) => (
  <section className="ds-bg-card rounded-2xl border border-border p-6">
    <h2 className="ds-text-primary mb-3 flex items-center gap-2 font-bold">
      {title}
    </h2>
    <div className="divide-y divide-border border-t border-border">
      {children}
    </div>
  </section>
);

const Row = ({
  label,
  desc,
  children,
}: {
  label: string;
  desc?: string;
  children?: ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <div>
      <p className="ds-text-sm ds-text-primary">{label}</p>
      {desc && <p className="ds-text-xs ds-text-secondary">{desc}</p>}
    </div>
    {children}
  </div>
);

const Toggle = ({
  label,
  checked,
  onClick,
}: {
  label: string;
  checked: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    role="switch"
    aria-label={label}
    aria-checked={checked}
    onClick={onClick}
    dir="ltr"
    className={`h-6 w-11 shrink-0 cursor-pointer rounded-full p-0.5 ${
      checked ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600"
    }`}
  >
    <span
      className={`block size-5 rounded-full bg-white transition-transform ${
        checked ? "translate-x-5" : ""
      }`}
    />
  </button>
);

export default function AccountPreferences({ orgId }: { orgId: string }) {
  const t = useTranslations("dashboard.PrefernceStudent.member");

  const {
    user,
    org,
    connected,
    devices,
    password,
    setPassword,
    askPassword,
    setAskPassword,
    showDevices,
    setShowDevices,
    resolvedTheme,
    toggleTheme,
    handleTwoStepToggle,
    handleTwoStepConfirm,
    handleCalendar,
    handleSignOut,
    isLoading,
    isError,
    isTwoStepPending,
    isSignOutPending,
    isCalendarPending,
  } = useAccountPreferences({ orgId });

  if (isError) {
    return <p className="ds-text-secondary">{t("error")}</p>;
  }

  if (isLoading || !user || !org) {
    return <AccountPreferencesSkeleton />;
  }

  const rules = [
    ["minimum", `${org.min_attendance_percent}%`],
    ["breaks", t(org.rules.breaks_allowed ? "allowed" : "notAllowed")],
    ["idle", t(org.rules.idle_tracking ? "tracked" : "notTracked")],
    ["recordings", t(org.rules.recording_consent_notice ? "told" : "notTold")],
    ["twoStep", t(org.rules.two_factor_required ? "required" : "yourChoice")],
  ] as const;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="ds-text-primary text-2xl font-bold">{t("title")}</h1>
        <p className="ds-text-sm ds-text-secondary">{t("subtitle")}</p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <Card title={t("security")}>


            <div>
              <Row label={t("twoStep")} desc={t("twoStepDesc")}>
                <Toggle
                  label={t("twoStep")}
                  checked={user.two_factor_enabled}
                  onClick={handleTwoStepToggle}
                />
              </Row>

              {askPassword && (
                <div className="flex gap-2 pb-3">
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("password")}
                  />

                  <Button
                    type="button"
                    disabled={!password || isTwoStepPending}
                    onClick={handleTwoStepConfirm}
                  >
                    {t("confirm")}
                  </Button>
                </div>
              )}
            </div>

            <Row label={t("avatar")} desc={t("avatarDesc")}>
              <span
                className="flex size-10 items-center justify-center rounded-full font-bold text-white"
                style={{
                  backgroundColor: user.avatar?.color ?? "#64748b",
                }}
              >
                {user.avatar?.face ?? user.name.charAt(0)}
              </span>
            </Row>

            <div>
              <button
                type="button"
                onClick={() => setShowDevices(!showDevices)}
                aria-expanded={showDevices}
                className="w-full cursor-pointer text-start"
              >
                <Row label={t("devices")} desc={t("devicesDesc")}>
                  <ChevronRight className="ds-text-secondary size-4 rtl:rotate-180" />
                </Row>
              </button>

              {showDevices &&
                devices.map((device) => (
                  <Row
                    key={device.id}
                    label={device.ip_address}
                    desc={device.user_agent}
                  >
                    {device.current ? (
                      <span className="ds-text-xs ds-text-secondary">
                        {t("thisDevice")}
                      </span>
                    ) : (
                      <Button
                        type="button"
                        variant="outline"
                        disabled={isSignOutPending}
                        onClick={() => handleSignOut(device.id)}
                      >
                        {t("signOut")}
                      </Button>
                    )}
                  </Row>
                ))}
            </div>
          </Card>

          <Card
            title={
              <>
                <Calendar className="size-4" />
                Google Calendar
              </>
            }
          >
            <Row
              label={t(connected ? "connected" : "notConnected")}
              desc={t("calendarDesc", { name: org.name })}
            >
              <Button
                type="button"
                variant="outline"
                disabled={isCalendarPending}
                onClick={handleCalendar}
              >
                {t(connected ? "disconnect" : "connect")}
              </Button>
            </Row>
          </Card>
        </div>

        <Card title={t("rulesTitle", { name: org.name })}>
          {rules.map(([key, value]) => (
            <Row key={key} label={t(key)}>
              <span className="ds-text-sm ds-text-secondary text-end">
                {value}
              </span>
            </Row>
          ))}
        </Card>
      </div>
    </div>
  );
}
