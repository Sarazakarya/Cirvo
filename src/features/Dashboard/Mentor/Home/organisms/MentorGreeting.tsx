import { useTranslations } from "next-intl";
import { getGreetingKey } from "../data/greeting";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface Props {
  name: string;
  sessions: number;
  students: number;
}

const MentorGreeting = ({ name, sessions, students }: Props) => {
  const tg = useTranslations("dashboard.overview.greeting");

  return (
    <div className="space-y-1">
      <Title as="h1" size="2xl" variant="primary" className="font-bold">
        {tg(getGreetingKey(new Date().getHours()), { name })}
      </Title>
      <Text size="sm" variant="secondary">
        {tg("subtitle", { sessions, students })}
      </Text>
    </div>
  );
};

export default MentorGreeting;
