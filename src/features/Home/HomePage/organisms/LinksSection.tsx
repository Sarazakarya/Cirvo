import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Section from "../atoms/Section";
import SectionHeading from "../molecules/SectionHeading";
import AccessLinksCard from "../molecules/AccessLinksCard";

const LinksSection = () => {
  const t = useTranslations("home.links");

  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <SectionHeading
            align="start"
            title={t("title")}
            subtitle={t("description")}
          />
          <Button variant="outline">{t("cta")}</Button>
        </div>

        <AccessLinksCard />
      </div>
    </Section>
  );
};

export default LinksSection;
