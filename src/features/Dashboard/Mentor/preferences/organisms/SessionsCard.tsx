"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useSessions } from "../hooks/useSessions";
import SectionCard from "../molecules/SectionCard";

const SessionsCard = () => {
  const t = useTranslations("dashboard.mentorPreferences");
  const locale = useLocale();
  const s = useSessions();

  return (
    <SectionCard title={t("devices")}>
      {s.isError && (
        <p className="ds-text-sm ds-text-secondary">{t("error")}</p>
      )}
      {s.isLoading && (
        <p className="ds-text-sm ds-text-secondary">{t("loading")}</p>
      )}

      <ul className="divide-y divide-border">
        {s.sessions.map((session) => (
          <li
            key={session.id}
            className="flex items-center justify-between gap-3 py-3"
          >
            <div className="min-w-0">
              <p dir="ltr" className="ds-text-sm ds-text-primary truncate">
                {session.user_agent}
              </p>
              <p className="ds-text-secondary text-xs">
                {session.ip_address} ·{" "}
                {new Date(session.last_active_at).toLocaleString(locale)}
              </p>
            </div>

            {session.current ? (
              <span className="ds-text-secondary text-xs">
                {t("thisDevice")}
              </span>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={s.isBusy}
                onClick={() => s.signOut(session.id)}
              >
                {t("signOut")}
              </Button>
            )}
          </li>
        ))}
      </ul>

      {s.sessions.length > 1 && (
        <Button
          type="button"
          variant="outline"
          disabled={s.isBusy}
          onClick={s.signOutOthers}
        >
          {t("signOutOthers")}
        </Button>
      )}
    </SectionCard>
  );
};

export default SessionsCard;
