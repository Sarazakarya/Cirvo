"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { CheckCircle } from "@/assets/icons/icons";

export function PasswordResetSuccess() {
  const t = useTranslations("auth.resetPassword");

  return (
    <div className="w-full space-y-6 text-center">
      <div className="flex justify-center">
        <CheckCircle size={56} className="text-green-500" />
      </div>

      <div className="space-y-2">
        <Title size="2xl" variant="primary" as="h1">
          {t("passwordReset")}
        </Title>

        <Text size="sm" variant="secondary">
          {t("successDescription")}
        </Text>
      </div>

      <Link
        href="/sign-in"
        className="flex h-11 w-full items-center justify-center rounded-lg bg-linear-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-white shadow-none hover:opacity-90"
      >
        {t("backToSignIn")}
      </Link>
    </div>
  );
}
