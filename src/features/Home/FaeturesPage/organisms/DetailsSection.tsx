import { Activity, Link2, ShieldCheck, Timer } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import SectionHeading from "../../HomePage/molecules/SectionHeading";
import Section from "../../HomePage/atoms/Section";
import CompareCard from "../molecules/CompareCard";
import { details } from "../data/features";
import CirvoRow from "../molecules/CirvoRow";
import UsualRow from "../molecules/UsualRow";

const ICONS = {
  reconnects: <Link2 className="size-3.5" />,
  window: <Timer className="size-3.5" />,
  corrections: <ShieldCheck className="size-3.5" />,
  measured: <Activity className="size-3.5" />,
};

const DetailsSection = () => {
  const t = useTranslations("features.details");

  return (
    <Section className="bg-muted">
      <div className="space-y-10">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <CompareCard variant="usual" title={t("usual")}>
            {details.map((key) => (
              <UsualRow
                key={key}
                icon={ICONS[key]}
                label={t(`items.${key}.label`)}
                text={t(`items.${key}.usual`)}
              />
            ))}
          </CompareCard>

          <CompareCard variant="cirvo" title={t("withCirvo")}>
            {details.map((key) => (
              <CirvoRow key={key} text={t(`items.${key}.cirvo`)} />
            ))}
          </CompareCard>
        </div>
      </div>
    </Section>
  );
};

export default DetailsSection;
