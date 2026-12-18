import { useLocale, useTranslations } from "next-intl";
import { NEXT_SESSION } from "../data/mentorHome";
import { formatClock } from "@/features/Dashboard/Admin/attendancePage/data/date";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const NextSessionBanner = () => {
  const t = useTranslations("dashboard.mentorHome.nextSession");
  const tt = useTranslations("dashboard.overview.teams");
  const tr = useTranslations("dashboard.virtualOffice.rooms");
  const locale = useLocale();

  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#0e7490] via-[#0b3a5c] to-[#0b1230] p-5 text-white sm:p-6">
      <div className="space-y-1">
        <Text size="xs" className="text-white/70">
          {t("nextIn", { minutes: NEXT_SESSION.startsInMinutes })}
        </Text>

        <Title as="h3" size="xl" className="font-bold text-white">
          {t("title", {
            cohort: tt(NEXT_SESSION.cohort),
            start: formatClock(NEXT_SESSION.start, locale),
            end: formatClock(NEXT_SESSION.end, locale),
          })}
        </Title>

        <Text size="xs" className="text-white/70">
          {t("meta", {
            room: tr(NEXT_SESSION.room),
            expected: NEXT_SESSION.expected,
            grace: NEXT_SESSION.graceMinutes,
          })}
        </Text>
      </div>

      <div className="flex flex-wrap gap-2">
        <ButtonLink href="/mentor/virtual-office" variant="gradient" size="lg">
          {t("join")}
        </ButtonLink>

        <ButtonLink
          href="/mentor/student-attendance"
          variant="outline"
          size="lg"
          className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
        >
          {t("viewStudents")}
        </ButtonLink>
      </div>
    </section>
  );
};

export default NextSessionBanner;
