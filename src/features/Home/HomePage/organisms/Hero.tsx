import { useTranslations } from "next-intl";
import Container from "../atoms/Container";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import HeroVisual from "../molecules/HeroVisual";

const Hero = () => {
  const t = useTranslations("home.hero");

  return (
    <section className="overflow-hidden bg-linear-to-b from-brand-100 to-background">
      <Container className="grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-2 lg:py-24">
        <div className="space-y-6 text-center lg:text-start">
          <h1 className="ds-text-primary text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            {t("title")}
          </h1>

          <p className="ds-text-secondary mx-auto max-w-xl text-base sm:text-lg lg:mx-0">
            {t("description")}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <ButtonLink
              href="/register"
              variant="gradient"
              className="h-11 rounded-xl px-6"
            >
              {t("primary")}
            </ButtonLink>
            <ButtonLink
              href="/features"
              variant="outline"
              className="h-11 rounded-xl px-6"
            >
              {t("secondary")}
            </ButtonLink>
          </div>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
};

export default Hero;
