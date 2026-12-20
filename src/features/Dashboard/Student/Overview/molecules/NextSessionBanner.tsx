"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface NextSessionBannerProps {
  officeHref?: string;
}

const NextSessionBanner = ({
  officeHref = "/student/virtual-office",
}: NextSessionBannerProps) => {
  const t = useTranslations("dashboard.studentHome.banner");

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#090d1f] via-[#0e1c3b] to-[#0a4b68] px-6 py-5 text-white shadow-sm sm:flex-row sm:items-center">
      <div className="space-y-1">
        <Text size="xs" className="font-medium text-white/70">
          {t("countdown")}
        </Text>

        <Title
          as="h2"
          size="xl"
          className="font-bold tracking-tight text-white sm:text-2xl"
        >
          {t("sessionTitle")}
        </Title>

        <Text size="xs" className="text-white/75">
          {t("meta")}
        </Text>
      </div>

      <Button
        asChild
        className="h-10 shrink-0 rounded-xl bg-[#2563eb] px-5 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
      >
        <Link href={officeHref}>{t("cta")}</Link>
      </Button>
    </div>
  );
};

export default NextSessionBanner;
