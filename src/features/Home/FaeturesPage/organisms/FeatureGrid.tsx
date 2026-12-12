import { useTranslations } from "next-intl";
import Section from "../../HomePage/atoms/Section";
import SectionHeading from "../../HomePage/molecules/SectionHeading";
import VirtualOfficeCard from "../molecules/VirtualOfficeCard";
import DriveCard from "../molecules/DriveCard";
import AccessLinksCard from "../molecules/AccessLinksCard";
import SmartAttendanceCard from "../molecules/SmartAttendanceCard";
import ReportsCard from "../molecules/ReportsCard";
import SchedulesCard from "../molecules/SchedulesCard";

const FeatureGrid = () => {
  const t = useTranslations("features.parts");

  return (
    <Section>
      <div className="space-y-10">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <VirtualOfficeCard className="md:col-span-2 lg:row-span-2" />
          <SmartAttendanceCard />
          <ReportsCard />
          <SchedulesCard />
          <DriveCard />
          <AccessLinksCard />
        </div>
      </div>
    </Section>
  );
};

export default FeatureGrid;
