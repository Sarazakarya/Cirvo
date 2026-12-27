"use client";
import { useEffect, useMemo, useRef } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { useRequestReviewForm } from "../hooks/useRequestReviewForm";
import type { RequestReviewFormValues } from "../schemas/requestReviewSchema";
import type { RecentSessionItem } from "../types/StudentAttendanceReviewType";

interface Props {
  open: boolean;
  sessions: RecentSessionItem[];
  initialSessionId: string;
  onClose: () => void;
  onSubmitReview?: (values: RequestReviewFormValues) => void | Promise<void>;
}

const RequestReviewModal = ({
  open,
  sessions,
  initialSessionId,
  onClose,
  onSubmitReview,
}: Props) => {
  const t = useTranslations("dashboard.studentAttendanceReview.modal");
  const wasOpenRef = useRef(false);

  const { register, errors, isSubmitting, onSubmit, reset } =
    useRequestReviewForm({
      defaultSessionId: initialSessionId,
      onSubmitReview,
      onClose,
    });

  const validSessions = useMemo(
    () => sessions.filter((session) => Boolean(session.id)),
    [sessions],
  );

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      const fallbackId =
        validSessions.find((s) => String(s.id) === String(initialSessionId))
          ?.id ??
        validSessions[0]?.id ??
        0;

      reset({
        session_id: Number(fallbackId) || 0,
        reason: "",
      });
    }
    wasOpenRef.current = open;
  }, [open, initialSessionId, validSessions, reset]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, isSubmitting, onClose]);

  if (!open) return null;

  const handleClose = () => {
    if (isSubmitting) return;
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[1px]"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-review-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="ds-bg-card border-border w-full max-w-md rounded-2xl border p-6 shadow-xl"
      >
        <Title as="h2" size="lg" variant="primary" className="font-bold">
          {t("title")}
        </Title>
        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>

        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="review-session"
              className="ds-text-xs ds-text-primary font-medium"
            >
              {t("sessionLabel")}
            </Label>

            <select
              id="review-session"
              disabled={isSubmitting}
              aria-invalid={!!errors.session_id}
              {...register("session_id", { valueAsNumber: true })}
              className="ds-bg-card border-border ds-text-primary h-10 w-full rounded-lg border px-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20 disabled:opacity-50"
            >
              <option value={0} disabled>
                {t("sessionLabel")}
              </option>
              {validSessions.map((session) => (
                <option key={String(session.id)} value={String(session.id)}>
                  {session.dateLabel} — {session.title}
                </option>
              ))}
            </select>

            {errors.session_id && (
              <Text size="xs" className="text-[#dc2626]">
                {errors.session_id.message}
              </Text>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="review-reason"
              className="ds-text-xs ds-text-primary font-medium"
            >
              {t("reasonLabel")}
            </Label>

            <Textarea
              id="review-reason"
              rows={4}
              placeholder={t("reasonPlaceholder")}
              aria-invalid={!!errors.reason}
              disabled={isSubmitting}
              {...register("reason")}
              className="ds-bg-card border-border ds-text-primary ds-text-sm min-h-24 resize-none rounded-lg focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />

            {errors.reason && (
              <Text size="xs" className="text-[#dc2626]">
                {errors.reason.message}
              </Text>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="h-9 rounded-lg px-4 text-xs font-medium"
            >
              {t("cancel")}
            </Button>
            <Button type="submit" disabled={isSubmitting} variant="gradient">
              {isSubmitting ? t("submitting") : t("submit")}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RequestReviewModal;
