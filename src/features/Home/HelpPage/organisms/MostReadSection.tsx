import { ArrowRight, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { mostReadArticles } from "../data/help";
import Section from "../../HomePage/atoms/Section";

const MostReadSection = () => {
  const t = useTranslations("help");

  return (
    <Section className="py-14 md:py-20">
      <div className="mx-auto max-w-4xl">
        <Title as="h2" size="2xl" isCenter>
          {t("mostRead.title")}
        </Title>

        <div className="mt-8 space-y-3">
          {mostReadArticles.map((article) => (
            <Link
              key={article.key}
              href={article.href}
              className="ds-bg-muted hover:ds-bg-brand-soft/60 border-border/60 group flex items-center justify-between gap-4 rounded-xl border px-5 py-4 transition"
            >
              <div className="flex min-w-0 items-center gap-3">
                <FileText className="ds-text-secondary group-hover:text-primary size-4 shrink-0 transition-colors" />

                <Text
                  size="sm"
                  variant="primary"
                  className="truncate font-medium"
                >
                  {t(`mostRead.items.${article.key}`)}
                </Text>
              </div>

              <ArrowRight className="ds-text-secondary group-hover:text-primary size-4 shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
            </Link>
          ))}
        </div>

        <div className="ds-bg-muted border-border/60 mt-8 flex flex-col justify-between gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:px-7">
          <div>
            <Title as="h3" size="lg">
              {t("supportCard.title")}
            </Title>

            <Text size="xs" className="mt-1">
              {t("supportCard.subtitle")}
            </Text>
          </div>

          <ButtonLink
            href="/contact"
            variant="gradient"
          >
            {t("supportCard.cta")}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
};

export default MostReadSection;
