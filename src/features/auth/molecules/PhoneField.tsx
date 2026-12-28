"use client";

import type { CSSProperties } from "react";
import { Controller, type Control, type FieldValues } from "react-hook-form";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { useTranslations } from "next-intl";
import { Label } from "@/components/ui/label";

type PhoneFieldProps<T extends FieldValues & { phone: string }> = {
  control: Control<T>;
  error?: string;
};

const phoneStyle = {
  "--react-international-phone-height": "44px",
  "--react-international-phone-border-color": "#000000",
  "--react-international-phone-border-radius": "8px",
} as CSSProperties;

export function PhoneField<T extends FieldValues & { phone: string }>({
  control,
  error,
}: PhoneFieldProps<T>) {
  const t = useTranslations("auth.login");

  return (
    <div className="space-y-2">
      <Label htmlFor="phone">{t("phone")}</Label>

      <Controller
        name={"phone" as never}
        control={control}
        render={({ field }) => (
          <PhoneInput
            defaultCountry="eg"
            value={field.value ?? ""}
            onChange={field.onChange}
            style={phoneStyle}
            className="w-full"
            inputClassName="!w-full !text-sm"
            inputProps={{
              id: "phone",
              name: field.name,
              onBlur: field.onBlur,
              placeholder: t("phonePlaceholder"),
              autoComplete: "tel",
              "aria-invalid": !!error,
            }}
          />
        )}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
