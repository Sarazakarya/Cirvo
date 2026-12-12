import { useTranslations } from "next-intl";
import Section from "../atoms/Section";
import SectionHeading from "../molecules/SectionHeading";
import { faq } from "../data/home";
import FaqItem from "../molecules/FaqItem";

const FaqSection = () => {
  const t = useTranslations("home.faq");

  return (
    <Section>
      <div className="space-y-10">
        <SectionHeading title={t("title")} />

        <div className="mx-auto max-w-2xl space-y-3">
          {faq.map((key, index) => (
            <FaqItem
              key={key}
              defaultOpen={index === 0}
              question={t(`items.${key}.question`)}
              answer={t(`items.${key}.answer`)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default FaqSection;
