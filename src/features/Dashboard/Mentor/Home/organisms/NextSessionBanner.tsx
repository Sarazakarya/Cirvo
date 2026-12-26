import { useLocale, useTranslations } from "next-intl";
import type { Session } from "../api/mentorHome";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const NextSessionBanner = ({ session }: { session?: Session }) => {
  const t = useTranslations("dashboard.mentorHome.nextSession");
  const locale = useLocale();

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#0e7490] via-[#0b3a5c] to-[#0b1230] p-5 text-white sm:p-6">
      <div className="space-y-1">
        <Title as="h3" size="xl" variant="white">
          {session?.schedule_name ?? "No upcoming sessions"}
        </Title>
        {session && (
          <Text size="xs" className="text-white/70">
            {new Date(session.starts_at).toLocaleString(locale, {
              weekday: "long",
              hour: "numeric",
              minute: "2-digit",
            })}
          </Text>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <ButtonLink href="/mentor/virtual-office" variant="gradient" size="lg">
          {t("join")}
        </ButtonLink>
        <ButtonLink
          href="/mentor/student-attendance"
          variant="outline"
          size="lg"
          className="border-white/40 bg-transparent text-white"
        >
          {t("viewStudents")}
        </ButtonLink>
      </div>
    </section>
  );
};

export default NextSessionBanner;
