import { useTranslations } from "next-intl";
import Section from "../atoms/Section";
import { ROLE_KEYS } from "../data/home";
import RoleCard from "../molecules/RoleCard";
import SectionHeading from "../molecules/SectionHeading";

const RolesSection = () => {
  const t = useTranslations("home.roles");

  return (
    <Section className="bg-[#0e1535]">
      <div className="space-y-10">
        <SectionHeading
          title={t("title")}
          subtitle={t("description")}
          className="[&_h2]:text-white [&_p]:text-white/80"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ROLE_KEYS.map((key) => (
            <RoleCard
              key={key}
              title={t(`items.${key}.title`)}
              description={t(`items.${key}.description`)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default RolesSection;
