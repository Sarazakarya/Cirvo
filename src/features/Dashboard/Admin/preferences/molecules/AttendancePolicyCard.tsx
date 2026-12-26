"use client";

import { useTranslations } from "next-intl";
import {
  Control,
  FieldErrors,
  UseFormRegister,
  useFormState,
} from "react-hook-form";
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

const fields = [
  { name: "name", label: "name", type: "text" },
  { name: "timezone", label: "timezone", type: "text" },
  { name: "minimumAttendance", label: "minimumAttendance", type: "number" },
  {
    name: "recordingRetentionDays",
    label: "recordingRetention",
    type: "number",
  },
  {
    name: "attendanceRetentionDays",
    label: "attendanceRetention",
    type: "number",
  },
] as const;

const AttendancePolicyCard = ({ register, control, errors }: Props) => {
  const t = useTranslations("dashboard.preferences");

  // القيم اللي جت من الباك، مش اللي بتتكتب دلوقتي
  const { defaultValues } = useFormState({ control });

  const visibleFields = fields.filter((field) => {
    const value = defaultValues?.[field.name];
    return value !== undefined && value !== null && value !== "";
  });

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="space-y-5 p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("attendance.title")}
        </Title>

        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
          {visibleFields.map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="ds-text-secondary mb-1.5 block text-xs"
              >
                {t(`attendance.${field.label}`)}
              </label>

              <Input
                id={field.name}
                type={field.type}
                {...register(field.name)}
                className="h-10 rounded-xl text-xs"
              />

              {errors[field.name] && (
                <p className="mt-1 text-[11px] text-[#e5484d]">
                  {errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}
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
