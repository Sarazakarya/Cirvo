"use client";
import { Controller } from "react-hook-form";
import { useTranslations } from "next-intl";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import PasswordField from "../molecules/PasswordField";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import useResetPasswordForm from "../hooks/useResetPasswordForm";

export function ResetPasswordForm() {
  const t = useTranslations("auth.resetPassword");

  const { register, control, handleSubmit, errors, isSubmitting, onSubmit } =
    useResetPasswordForm();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full space-y-5"
    >
      <div className="space-y-2">
        <Title size="3xl" variant="primary" as="h1">
          {t("title")}
        </Title>

        <Text size="sm" variant="secondary">
          {t("description")}
        </Text>
      </div>

      <div className="space-y-2 flex items-center justify-center gap-4">
        <div className="flex flex-col items-center gap-2">
          <Controller
            name="code"
            control={control}
            render={({ field }) => (
              <InputOTP
                maxLength={6}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
              >
                <InputOTPGroup className="gap-3">
                  {[0, 1, 2, 3,4,5].map((index) => (
                    <InputOTPSlot
                      key={index}
                      index={index}
                      className="size-14 rounded-md border border-gray-500 text-xl font-semibold"
                    />
                  ))}
                </InputOTPGroup>
              </InputOTP>
            )}
          />

          {errors.code && (
            <Text size="xs" variant="red">
              {t(errors.code.message as never)}
            </Text>
          )}
        </div>
      </div>

      {/* New Password */}
      <PasswordField
        id="newPassword"
        label={t("newPassword")}
        placeholder={t("newPasswordPlaceholder")}
        registration={register("newPassword")}
        error={
          errors.newPassword?.message
            ? t(errors.newPassword.message)
            : undefined
        }
      />

      <Button
        type="submit"
        variant="gradient"
        className="h-11 w-full cursor-pointer rounded-lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </Button>
    </form>
  );
}
