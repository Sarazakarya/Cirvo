"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { PhoneField } from "../molecules/PhoneField";
import PasswordField from "../molecules/PasswordField";
import useSignInForm from "../hooks/useSignInForm";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

export function SignInForm() {
  const t = useTranslations("auth.login");

  const { register, handleSubmit, errors, onSubmit, isSubmitting, control } =
    useSignInForm();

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

        <Text size="sm" variant="secondary" className="font-medium leading-6">
          {t("description")}
        </Text>
      </div>

      <PhoneField
        control={control}
        error={errors.phone?.message ? t(errors.phone.message) : undefined}
      />

      <PasswordField
        id="password"
        label={t("password")}
        placeholder={t("passwordPlaceholder")}
        registration={register("password")}
        error={
          errors.password?.message ? t(errors.password.message) : undefined
        }
      />

      {/* Forgot Password */}
      <div className="flex justify-end">
        <Link
          href="/forgot-password"
          className="text-xs font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline"
        >
          {t("forgotPassword")}
        </Link>
      </div>

      {/* Submit */}
      <Button
        type="submit"
        variant="gradient"
        className="h-11 w-full cursor-pointer rounded-lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </Button>

      {/* OR */}
      <div className="flex items-center gap-3 py-2">
        <div className="h-px flex-1 bg-slate-200" />
        <Text size="xs" variant="secondary">
          {t("or")}
        </Text>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="space-y-3 text-center">
        <Link
          href="/sign-up"
          className="flex h-11 w-full items-center justify-center rounded-lg border border-slate-200 bg-transparent text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
        >
          {t("registerCompany")}
        </Link>

        <Text size="xs" variant="secondary" className="leading-5" isCenter>
          {t("registrationNote")}
        </Text>
      </div>
    </form>
  );
}
