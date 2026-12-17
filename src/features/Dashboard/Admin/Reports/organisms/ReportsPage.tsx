"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Text from "@/shared/components/atoms/Text";
import ReportPeriodTabs from "../molecules/ReportPeriodTabs";
import ReportsContent from "./ReportsContent";
import EmailScheduleDialog from "./EmailScheduleDialog";
import type { ReportPeriod } from "../types/report";

const ReportsPage = () => {
  const t = useTranslations("dashboard.reports");

  const [period, setPeriod] = useState<ReportPeriod>("monthly");
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <section className="flex flex-col gap-5">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <Text size="lg" variant="primary" className="font-semibold">
            {t("title")}
          </Text>

          <Text size="sm" variant="secondary">
            {t("description")}
          </Text>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ReportPeriodTabs value={period} onChange={setPeriod} />

          <Button onClick={() => setDialogOpen(true)}>
            {t("email.button")}
          </Button>
        </div>
      </header>

      <ReportsContent period={period} />

      <EmailScheduleDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </section>
  );
};

export default ReportsPage;