"use client";
import Link from "next/link";
import { ArrowLeft } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import useSignUpForm from "../hooks/useSignUpForm";
import Title from "@/shared/components/atoms/Title";
import AuthTextField from "../molecules/AuthTextField";
import PasswordField from "../molecules/PasswordField";
import Text from "@/shared/components/atoms/Text";

const SignUpForm = () => {
  const t = useTranslations("auth.register");

  const { register, handleSubmit, errors, isSubmitting, onSubmit } =
    useSignUpForm();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full  space-y-5"
      noValidate
    >
      <Link
        href="/sign-in"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-violet-600"
      >
        <ArrowLeft size={18} className="rtl:rotate-180" />
        {t("backToLogin")}
      </Link>

      <div className="space-y-2">
        <Title size="3xl" variant="primary" as="h1">
          {t("title")}
        </Title>

        <Text size="xs" variant="secondary">
          {t("description")}
        </Text>
      </div>

      {/* Company Name */}
      <AuthTextField
        id="companyName"
        label={t("companyName")}
        placeholder={t("companyNamePlaceholder")}
        registration={register("companyName")}
        error={errors.companyName?.message}
      />

      {/* Full Name */}
      <AuthTextField
        id="fullName"
        label={t("fullName")}
        placeholder={t("fullNamePlaceholder")}
        registration={register("fullName")}
        error={errors.fullName?.message}
      />

      {/* Email */}
      <AuthTextField
        id="email"
        label={t("email")}
        placeholder={t("emailPlaceholder")}
        type="email"
        registration={register("email")}
        error={errors.email?.message}
      />

      <PasswordField
        id="password"
        label={t("password")}
        placeholder={t("passwordPlaceholder")}
        registration={register("password")}
        error={errors.password?.message}
      />

      <PasswordField
        id="confirmPassword"
        label={t("confirmPassword")}
        placeholder={t("confirmPasswordPlaceholder")}
        registration={register("confirmPassword")}
        error={errors.confirmPassword?.message}
      />

      <AuthTextField
        id="studentsNumber"
        label={t("studentsNumber")}
        placeholder={t("studentsNumberPlaceholder")}
        type="number"
        registration={register("studentsNumber")}
        error={errors.studentsNumber?.message}
      />

      <div className="space-y-1">
        <div className="flex items-start gap-2">
          <input
            id="acceptTerms"
            type="checkbox"
            className="mt-1 size-4 shrink-0 accent-violet-600"
            {...register("acceptTerms")}
          />

          <label
            htmlFor="acceptTerms"
            className="text-sm leading-6 text-slate-600"
          >
            {t("agreeTo")}{" "}
            <Link
              href="/terms"
              className="font-medium text-violet-600 hover:underline"
            >
              {t("terms")}
            </Link>{" "}
            {t("and")}{" "}
            <Link
              href="/privacy"
              className="font-medium text-violet-600 hover:underline"
            >
              {t("privacy")}
            </Link>
          </label>
        </div>

        {errors.acceptTerms?.message && (
          <p className="text-xs text-red-500">{t("acceptTermsError")}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="gradient"
        className="h-11 w-full rounded-lg cursor-pointer"
        disabled={isSubmitting}
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </Button>
    </form>
  );
};

export default SignUpForm;
