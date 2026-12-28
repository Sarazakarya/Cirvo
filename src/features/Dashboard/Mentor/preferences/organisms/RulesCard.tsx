"use client";

import { useTranslations } from "next-intl";
import type { OrganizationResponse } from "@/features/Dashboard/Admin/preferences/api/preferences";
import SectionCard from "../molecules/SectionCard";

const RulesCard = ({ org }: { org: OrganizationResponse["data"] }) => {
  const t = useTranslations("dashboard.mentorPreferences");
  const { rules } = org;

  const rows = [
    ["minimum", `${org.min_attendance_percent}%`],
    ["breaks", t(rules.breaks_allowed ? "allowed" : "notAllowed")],
    ["idle", t(rules.idle_tracking ? "tracked" : "notTracked")],
    ["lateness", t(rules.mentor_lateness_alerts ? "on" : "off")],
    ["recordings", t(rules.recording_consent_notice ? "told" : "notTold")],
    ["twoStep", t(rules.two_factor_required ? "required" : "yourChoice")],
  ] as const;

  return (
    <SectionCard title={t("rulesTitle", { name: org.name })}>
      <dl className="divide-y divide-border">
        {rows.map(([key, value]) => (
          <div key={key} className="flex justify-between gap-3 py-3">
            <dt className="ds-text-sm ds-text-primary">{t(key)}</dt>
            <dd className="ds-text-sm ds-text-secondary">{value}</dd>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
};

export default RulesCard;
