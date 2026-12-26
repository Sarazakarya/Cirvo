"use client";
import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { AttendanceRow } from "../types/attendancetype";
import { buildAttendanceCsv } from "../data/attendanceCsv";
import { formatClock } from "../data/date";
import { csv_status } from "../data/attendance";

const ExportCsvDialog = ({ rows }: { rows: AttendanceRow[] }) => {
  const t = useTranslations("dashboard.attendance");
  const locale = useLocale();

  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const csv = open
    ? buildAttendanceCsv(
        rows.map((row) => ({
          member: row.name,
          team: row.teamName,
          scheduledStart: formatClock(row.start, locale),
          firstJoin: row.firstJoin ? formatClock(row.firstJoin, locale) : "",
          lateness: row.lateness,
          connectedMin: row.connectedMin,
          disconnects: row.disconnects,
          status: csv_status[row.status],
        })),
      )
    : "";

  const copyCsv = async () => {
    try {
      await navigator.clipboard.writeText(csv);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setCopied(false);
  };

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="lg"
        onClick={() => setOpen(true)}
      >
        <Download className="size-4" />
        {t("exportCsv")}
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader className="text-start">
            <DialogTitle>{t("csv.title")}</DialogTitle>
            <DialogDescription>{t("csv.description")}</DialogDescription>
          </DialogHeader>

          <pre
            dir="ltr"
            className="ds-bg-muted max-h-64 overflow-auto rounded-lg border border-border p-3 font-mono text-xs leading-relaxed whitespace-pre text-start"
          >
            {csv}
          </pre>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => handleOpenChange(false)}
            >
              {t("csv.close")}
            </Button>

            <Button type="button" size="lg" onClick={copyCsv}>
              {copied ? (
                <Check className="size-4" />
              ) : (
                <Copy className="size-4" />
              )}
              {copied ? t("csv.copied") : t("csv.copy")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ExportCsvDialog;
