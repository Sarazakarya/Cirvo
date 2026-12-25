"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ReportPeriod } from "../types/report";

interface Props {
  open: boolean;
  onClose: () => void;
  onSchedule?: (payload: {
    frequency: ReportPeriod;
    recipient: string;
  }) => Promise<unknown>;
  isSubmitting?: boolean;
}

const isReportPeriod = (value: string): value is ReportPeriod =>
  value === "daily" || value === "weekly" || value === "monthly";

const EmailScheduleDialog = ({
  open,
  onClose,
  onSchedule,
  isSubmitting = false,
}: Props) => {
  const t = useTranslations("dashboard.reports.email");
  const [frequency, setFrequency] = useState<ReportPeriod>("weekly");
  const [recipient, setRecipient] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [prevOpen, setPrevOpen] = useState(open);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setErrorMessage(null);
    }
  }

  const handleClose = () => {
    if (isSubmitting) return;
    setErrorMessage(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedRecipient = recipient.trim();
    if (!trimmedRecipient) return;

    try {
      if (onSchedule) {
        await onSchedule({
          frequency,
          recipient: trimmedRecipient,
        });
      }
      setRecipient("");
      setFrequency("weekly");
      onClose();
    } catch {
      setErrorMessage(t("error"));
    }
  };

  return (
    <Dialog open={open} onOpenChange={(value) => !value && handleClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="report-frequency" className="text-sm font-medium">
              {t("frequency")}
            </label>

            <Select
              value={frequency}
              onValueChange={(value) => {
                if (value && isReportPeriod(value)) {
                  setFrequency(value);
                }
              }}
            >
              <SelectTrigger id="report-frequency" className="w-full">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="daily">{t("daily")}</SelectItem>
                <SelectItem value="weekly">{t("weekly")}</SelectItem>
                <SelectItem value="monthly">{t("monthly")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="report-recipient" className="text-sm font-medium">
              {t("recipients")}
            </label>

            <Input
              id="report-recipient"
              type="email"
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              placeholder={t("emailPlaceholder")}
              disabled={isSubmitting}
              required
            />
          </div>

          {errorMessage ? (
            <p className="text-sm text-destructive" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              {t("close")}
            </Button>

            <Button type="submit" variant="gradient" disabled={isSubmitting}>
              {t("submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EmailScheduleDialog;
