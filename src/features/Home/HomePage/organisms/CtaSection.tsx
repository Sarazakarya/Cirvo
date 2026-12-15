import Image from "next/image";
import { useTranslations } from "next-intl";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import { Logo3D } from "@/assets/images/img";
import Section from "../atoms/Section";

const CtaSection = () => {
  const t = useTranslations("cta");

  return (
    <Section>
      <div className="relative overflow-hidden rounded-3xl bg-[#050814] px-7 py-12 text-white shadow-2xl sm:px-12 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_65%_at_62%_55%,rgba(109,94,252,0.28),transparent_70%),radial-gradient(ellipse_45%_55%_at_84%_52%,rgba(56,189,248,0.22),transparent_70%)]"
        />

        <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[2.35rem] md:leading-[1.18]">
              {t("title")}
            </h2>

            <p className="ds-text-sm mt-3.5 text-white/65">{t("subtitle")}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink
                href="/signup"
                variant="gradient"
                className="h-9 rounded-lg bg-linear-to-r from-[#5b4df5] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.45)] hover:opacity-95"
              >
                {t("primaryCta")}
              </ButtonLink>

              <ButtonLink
                href="/pricing"
                variant="outline"
                className="h-9 rounded-lg border-white/15 bg-white/4 px-4 text-xs font-medium text-white/90 hover:border-white/25 hover:bg-white/8 hover:text-white"
              >
                {t("secondaryCta")}
              </ButtonLink>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="relative hidden shrink-0 items-center justify-center md:flex md:pe-4"
          >
            <div className="pointer-events-none absolute size-44 rounded-full bg-[#38bdf8]/20 blur-2xl" />
            <Image
              src={Logo3D}
              alt=""
              width={256}
              height={256}
              className="relative z-10 size-60 object-contain"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default CtaSection;
