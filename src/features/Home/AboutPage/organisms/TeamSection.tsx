import { useTranslations } from "next-intl";
import TeamCard from "../molecules/TeamCard";
import Section from "../../HomePage/atoms/Section";
import { status, team } from "../data/about";
const TeamSection = () => {
  const t = useTranslations("about.team");

  return (
    <Section>
      <div className="space-y-10">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          {t("title")}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <TeamCard
              key={member.key}
              initials={t(`members.${member.key}.initials`)}
              name={t(`members.${member.key}.name`)}
              role={t(`members.${member.key}.role`)}
              bio={t(`members.${member.key}.bio`)}
              presence={t("presence", {
                status: t(`status.${member.status}`),
                location: t(`locations.${member.location}`),
              })}
              dotClass={status[member.status]}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default TeamSection;
