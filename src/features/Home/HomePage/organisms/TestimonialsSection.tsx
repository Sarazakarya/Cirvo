import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";

import Section from "../atoms/Section";
import SectionHeading from "../molecules/SectionHeading";
import { testimonials } from "../data/home";

const TestimonialsSection = () => {
  const t = useTranslations("testimonials");

  return (
    <Section className="ds-bg-muted">
      <div className="space-y-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />

        <div className="relative mx-auto max-w-6xl px-3 py-3">
          {/* الخط المتعرج المتصل في الخلفية على الشاشات الكبيرة */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block rtl:scale-x-[-1]"
          >
            <defs>
              <linearGradient
                id="testimonials-ribbon"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#6254e7" />
                <stop offset="35%" stopColor="#4f6ef7" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>

            <path
              d="
                M 4 28
                L 4 292
                Q 4 316 28 316
                L 372 316
                Q 396 316 396 292
                L 396 28
                Q 396 4 420 4
                L 780 4
                Q 804 4 804 28
                L 804 292
                Q 804 316 828 316
                L 1172 316
                Q 1196 316 1196 292
                L 1196 14
              "
              fill="none"
              stroke="url(#testimonials-ribbon)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* الكروت الثلاثة منفصلة فوق الخط بمسافة متساوية */}
          <div className="relative z-10 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-6">
            {testimonials.map((item) => (
              <div
                key={item.key}
                className="ds-bg-card flex w-full flex-col justify-between rounded-2xl p-6 shadow-xs"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block select-none text-4xl leading-none font-black text-[#3b82f6]"
                  >
                    “
                  </span>

                  <p className="ds-text-sm ds-text-primary mt-3 text-base leading-7">
                    {t(`items.${item.key}.quote`)}
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <div
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
                      item.avatarBg,
                    )}
                  >
                    {item.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="ds-text-sm ds-text-primary truncate font-semibold">
                      {t(`items.${item.key}.name`)}
                    </p>

                    <p className="ds-text-xs ds-text-secondary truncate">
                      {t(`items.${item.key}.role`)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default TestimonialsSection;
