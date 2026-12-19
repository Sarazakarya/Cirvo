"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useRequestEditForm } from "../hooks/useRequestEditForm";

import type { RequestEditFormValues } from "../schemas/requestEditSchema";
import type {
  AttendanceRowStatus,
  StudentAttendanceItem,
} from "../types/StudentAttendanceType";

interface RequestEditModalProps {
  student: StudentAttendanceItem | null;
  onClose: () => void;
  onSubmitEdit: (
    studentId: string,
    values: RequestEditFormValues,
  ) => void | Promise<void>;
}

const statusOptions: AttendanceRowStatus[] = [
  "on_time",
  "excused",
  "late",
  "absent",
  "partial",
];

const RequestEditModal = ({
  student,
  onClose,
  onSubmitEdit,
}: RequestEditModalProps) => {
  const t = useTranslations("dashboard.studentsAttendance.requestModal");
  const tStatus = useTranslations("dashboard.studentsAttendance.status");

  const { register, errors, isSubmitting, onSubmit, setValue, watch } =
    useRequestEditForm({
      initialStatus: student?.status ?? "on_time",
      onSubmitEdit: async (values) => {
        if (!student) return;

        await onSubmitEdit(student.id, values);
      },
      onClose,
    });

  const requestedStatus = watch("requestedStatus");

  return (
    <Dialog
      open={!!student}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="ds-bg-card border-border max-w-md rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="ds-text-lg ds-text-primary font-bold">
            {t("title")}
          </DialogTitle>

          <DialogDescription className="ds-text-xs ds-text-secondary">
            {student ? t("subtitle", { name: student.name }) : ""}
          </DialogDescription>
        </DialogHeader>

        {student && (
          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="requested-status"
                className="ds-text-xs ds-text-primary font-medium"
              >
                {t("statusLabel")}
              </Label>

              <Select
                value={requestedStatus}
                onValueChange={(value) =>
                  setValue("requestedStatus", value as AttendanceRowStatus, {
                    shouldValidate: true,
                  })
                }
              >
                <SelectTrigger
                  id="requested-status"
                  className="ds-bg-card border-border ds-text-primary h-10 w-full rounded-lg"
                >
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {tStatus(option)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {errors.requestedStatus && (
                <p className="text-xs text-[#e5484d]">
                  {errors.requestedStatus.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="request-reason"
                className="ds-text-xs ds-text-primary font-medium"
              >
                {t("reasonLabel")}
              </Label>

              <Textarea
                id="request-reason"
                rows={4}
                placeholder={t("reasonPlaceholder")}
                aria-invalid={!!errors.reason}
                {...register("reason")}
                className="ds-bg-card border-border ds-text-primary ds-text-sm min-h-24 resize-none rounded-lg focus-visible:border-primary focus-visible:ring-primary/20"
              />

              {errors.reason && (
                <p className="text-xs text-[#e5484d]">
                  {errors.reason.message}
                </p>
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

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs hover:opacity-95"
              >
                {isSubmitting ? t("submitting") : t("submit")}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default RequestEditModal;
