"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Session } from "../types/StudentHomeType";

interface NextSessionBannerProps {
  session?: Session;
  officeHref?: string;
}

const NextSessionBanner = ({
  session,
  officeHref = "/student/virtual-office",
}: NextSessionBannerProps) => {
  const t = useTranslations("dashboard.studentHome.banner");
  const locale = useLocale();

  const format = (iso: string) =>
    new Date(iso).toLocaleString(locale, {
      weekday: "long",
      hour: "numeric",
      minute: "2-digit",
    });

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#090d1f] via-[#0e1c3b] to-[#0a4b68] px-6 py-5 text-white shadow-sm sm:flex-row sm:items-center">
      <div className="space-y-1">
        {session && (
          <Text size="xs" variant="white">
            {format(session.starts_at)}
          </Text>
        )}

        <Title
          as="h2"
          size="xl"
          variant="white"
          className="font-bold tracking-tight  sm:text-2xl"
        >
          {session?.schedule_name ?? "No upcoming sessions"}
        </Title>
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
