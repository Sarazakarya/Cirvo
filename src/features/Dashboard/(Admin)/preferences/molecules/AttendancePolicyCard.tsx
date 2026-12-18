"use client";
import { useTranslations } from "next-intl";
import { Control, FieldErrors, UseFormRegister } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Title from "@/shared/components/atoms/Title";
import PreferenceToggleRow from "./PreferenceToggleRow";
import { PreferencesFormInput } from "../schemas/preferencesSchema";
import { attendanceToggles } from "../data/preferencesToggles";

interface Props {
  register: UseFormRegister<PreferencesFormInput>;
  control: Control<PreferencesFormInput>;
  errors: FieldErrors<PreferencesFormInput>;
}

const AttendancePolicyCard = ({ register, control, errors }: Props) => {
  const t = useTranslations("dashboard.preferences");

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="space-y-5 p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("attendance.title")}
        </Title>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="ds-text-secondary mb-1.5 block text-xs">
              {t("attendance.timezone")}
            </label>

            <Input
              {...register("timezone")}
              className="h-10 rounded-xl text-xs"
            />

            {errors.timezone && (
              <p className="mt-1 text-[11px] text-[#e5484d]">
                {errors.timezone.message}
              </p>
            )}
          </div>

          <div>
            <label className="ds-text-secondary mb-1.5 block text-xs">
              {t("attendance.gracePeriod")}
            </label>

            <Input
              type="number"
              {...register("gracePeriod")}
              className="h-10 rounded-xl text-xs"
            />

            {errors.gracePeriod && (
              <p className="mt-1 text-[11px] text-[#e5484d]">
                {errors.gracePeriod.message}
              </p>
            )}
          </div>

          <div>
            <label className="ds-text-secondary mb-1.5 block text-xs">
              {t("attendance.heartbeat")}
            </label>

            <Input
              type="number"
              {...register("heartbeatSec")}
              className="h-10 rounded-xl text-xs"
            />
          </div>

          <div>
            <label className="ds-text-secondary mb-1.5 block text-xs">
              {t("attendance.minimumAttendance")}
            </label>

            <Input
              type="number"
              {...register("minimumAttendance")}
              className="h-10 rounded-xl text-xs"
            />
          </div>
        </div>

        <div className="divide-y divide-border border-t border-border">
          {attendanceToggles.map((item) => (
            <PreferenceToggleRow
              key={item.key}
              control={control}
              name={item.key}
              label={t(`attendance.toggles.${item.key}.label`)}
              description={
                item.hasDesc
                  ? t(`attendance.toggles.${item.key}.desc`)
                  : undefined
              }
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AttendancePolicyCard;
