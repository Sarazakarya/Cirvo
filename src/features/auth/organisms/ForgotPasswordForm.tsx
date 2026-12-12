"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import useForgotPasswordForm from "../hooks/useForgotPasswordForm";
import Title from "@/shared/components/atoms/Title";
import { PhoneField } from "../molecules/PhoneField";
import Text from "@/shared/components/atoms/Text";

const ForgotPasswordForm = () => {
  const t = useTranslations("auth.forgotPassword");

  const { register, handleSubmit, errors, isSubmitting, onSubmit, control } =
    useForgotPasswordForm();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full space-y-6"
    >
      <Link
        href="/sign-in"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600"
      >
        <ArrowLeft size={18} className="rtl:rotate-180" />
        {t("backToSignIn")}
      </Link>

      <div className="space-y-2">
        <Title size="3xl" variant="primary" as="h1">
          {t("title")}
        </Title>

        <Text size="sm" variant="secondary" className="font-medium">
          {t("description")}
        </Text>
      </div>

      <PhoneField
        control={control}
        error={errors.phone?.message ? t(errors.phone.message) : undefined}
      />

      <Button
        type="submit"
        variant="link"
        disabled={isSubmitting}
        className="h-11 w-full rounded-lg cursor-pointer"
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </Button>
    </form>
  );
};

export default ForgotPasswordForm;
