"use client";

import { Controller, type Control, type FieldValues } from "react-hook-form";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";

import { Label } from "@/components/ui/label";
import { useTranslations } from "next-intl";

type PhoneFieldProps<T extends FieldValues & { phone: string }> = {
  control: Control<T>;
  error?: string;
};

export function PhoneField<T extends FieldValues & { phone: string }>({
  control,
  error,
}: PhoneFieldProps<T>) {
  const t = useTranslations("auth.login");

  return (
    <div className="space-y-2">
      <Label htmlFor="phone" className="text-sm font-medium text-slate-700">
        {t("phone")}
      </Label>

      <Controller
        name={"phone" as never}
        control={control}
        render={({ field }) => (
          <PhoneInput
            defaultCountry="eg"
            value={field.value}
            onChange={field.onChange}
            inputProps={{
              id: "phone",
              name: field.name,
              onBlur: field.onBlur,
              placeholder: t("phonePlaceholder"),
              autoComplete: "tel",
            }}
            className="phone-field w-full"
            inputClassName="!h-11 !w-full !rounded-lg !border !border-slate-200 !bg-white !text-sm !shadow-none"
            countrySelectorStyleProps={{
              buttonClassName:
                "!h-11 !rounded-lg !border !border-slate-200 !bg-white",
            }}
          />
        )}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
