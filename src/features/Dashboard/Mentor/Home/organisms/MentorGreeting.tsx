import { useTranslations } from "next-intl";

import {
  COHORT,
  SESSIONS_TODAY,
  STUDENTS_IN_COHORT,
} from "@/features/Dashboard/Mentor/Home/data/mentorHome";

import { getGreetingKey } from "../data/greeting";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const MentorGreeting = ({ name }: { name: string }) => {
  const t = useTranslations("dashboard.mentorHome");
  const tg = useTranslations("dashboard.overview.greeting");
  const tt = useTranslations("dashboard.overview.teams");

  return (
    <div className="space-y-1">
      <Title as="h1" size="2xl" variant="primary" className="font-bold">
        {tg(getGreetingKey(new Date().getHours()), { name })}
      </Title>

      <Text size="sm" variant="secondary">
        {t("subtitle", {
          sessions: SESSIONS_TODAY,
          students: STUDENTS_IN_COHORT,
          cohort: tt(COHORT),
        })}
      </Text>
    </div>
  );
};

export default MentorGreeting;
