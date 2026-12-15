import Section from "../atoms/Section";
import { useTranslations } from "next-intl";
import SectionHeading from "../molecules/SectionHeading";
import { RECORDING_POINT_KEYS } from "../data/home";
import CheckItem from "../molecules/CheckItem";
import RecordingsCard from "../molecules/RecordingsCard";

const RecordingsSection = () => {
  const t = useTranslations("home.recordings");

  return (
    <Section className="bg-muted">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6 lg:order-2">
          <SectionHeading
            align="start"
            title={t("title")}
            subtitle={t("description")}
          />

          <ul className="space-y-3">
            {RECORDING_POINT_KEYS.map((key) => (
              <CheckItem key={key} text={t(`points.${key}`)} />
            ))}
          </ul>
        </div>

        <div className="lg:order-1">
          <RecordingsCard />
        </div>
      </div>
    </Section>
  );
};

export default RecordingsSection;
