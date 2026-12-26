"use client";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  onSubmitReview: (values: RequestReviewFormValues) => void | Promise<void>;
}

const RequestReviewModal = ({
  open,
  sessions,
  initialSessionId,
  onClose,
  onSubmitReview,
}: Props) => {
  const t = useTranslations("dashboard.studentAttendanceReview.modal");

  const { register, errors, isSubmitting, onSubmit, setValue, watch } =
    useRequestReviewForm({
      defaultSessionId: initialSessionId,
      onSubmitReview,
      onClose,
    });

  const sessionId = watch("sessionId");

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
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

            <Select
              value={sessionId}
              onValueChange={(value) => {
                if (value) {
                  setValue("sessionId", value, { shouldValidate: true });
                }
              }}
            >
              <SelectTrigger
                id="review-session"
                className="ds-bg-card border-border ds-text-primary h-10 w-full rounded-lg"
              >
                <SelectValue placeholder={t("sessionLabel")} />
              </SelectTrigger>
              <SelectContent>
                {sessions.map((session) => (
                  <SelectItem key={session.id} value={session.id}>
                    {session.dateLabel} — {session.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {errors.sessionId && (
              <Text size="xs" className="text-[#dc2626]">
                {errors.sessionId.message}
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
              {...register("reason")}
              className="ds-bg-card border-border ds-text-primary ds-text-sm min-h-24 resize-none rounded-lg focus-visible:border-primary focus-visible:ring-primary/20"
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
              onClick={onClose}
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
