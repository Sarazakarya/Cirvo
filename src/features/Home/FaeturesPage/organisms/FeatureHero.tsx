import Image from "next/image";
import { useTranslations } from "next-intl";

import { HeroImageMain } from "@/assets/images/img";

import Container from "../../HomePage/atoms/Container";
import PillBadge from "../atoms/PillBadge";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

const FeatureHero = () => {
  const t = useTranslations("features.hero");

  return (
    <section className="bg-linear-to-b from-brand-100 to-background">
      <Container className="space-y-6 py-12 text-center sm:py-16">
        <PillBadge>{t("badge")}</PillBadge>

        <Title
          as="h1"
          size="3xl"
          isCenter
          className="mx-auto max-w-3xl leading-tight tracking-tight sm:text-5xl"
        >
          {t("title")}
        </Title>

        <Text
          size="sm"
          isCenter
          className="mx-auto max-w-xl leading-relaxed sm:ds-text-base"
        >
          {t("subtitle")}
        </Text>

        <div className="relative mx-auto mt-8 aspect-4/3 w-full max-w-5xl sm:aspect-16/10">
          <Image
            src={HeroImageMain}
            alt="Cirvo meeting preview"
            fill
            priority
            sizes="100vw"
            className="object-contain"
          />
        </div>
      </Container>
    </section>
  );
};

export default FeatureHero;
