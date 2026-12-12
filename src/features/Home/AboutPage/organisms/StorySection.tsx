import Image from "next/image";
import { useTranslations } from "next-intl";
import Section from "../../HomePage/atoms/Section";
import { HeroImageMain } from "@/assets/images/img";

const StorySection = () => {
  const t = useTranslations("about.story");

  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{t("title")}</h2>
          <p className="text-sm leading-6 text-muted-foreground">{t("p1")}</p>
          <p className="text-sm leading-6 text-muted-foreground">{t("p2")}</p>
        </div>

        <div >
          <Image
            src={HeroImageMain}
            alt={t("imageAlt")}
            className="h-auto w-full"
          />
        </div>
      </div>
    </Section>
  );
};

export default StorySection;
