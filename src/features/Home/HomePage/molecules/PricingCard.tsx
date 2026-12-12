import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import ButtonLink from "@/shared/components/atoms/ButtonLink";
import { PlanKey } from "../types/HomeType";

interface Props {
  planKey: PlanKey;
  price: number;
  href: string;
  featured?: boolean;
}

const PricingCard = ({ planKey, price, href, featured = false }: Props) => {
  const t = useTranslations("home.pricing");

  const features = t.raw(`plans.${planKey}.features`) as string[];

  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border p-6",
        featured
          ? "border-transparent bg-[#0c0f2e] text-white shadow-xl md:-my-3"
          : "ds-bg-card border-border",
      )}
    >
      {featured && (
        <span className="bg-primary mb-3 w-fit rounded-md px-2 py-0.5 text-xs font-medium text-white">
          {t("popular")}
        </span>
      )}

      <h3 className="font-semibold">{t(`plans.${planKey}.name`)}</h3>

      <p
        className={cn(
          "ds-text-xs mt-1",
          featured ? "text-white/70" : "ds-text-secondary",
        )}
      >
        {t(`plans.${planKey}.description`)}
      </p>

      <p className="mt-6 flex items-end gap-1.5">
        <span dir="ltr" className="text-4xl leading-none font-bold">
          ${price}
        </span>

        <span
          className={cn(
            "ds-text-xs",
            featured ? "text-white/60" : "ds-text-secondary",
          )}
        >
          {t("perSeat")}
        </span>
      </p>

      <ul className="mt-6 flex-1 space-y-2.5">
        {features.map((feature, index) => (
          <li
            key={`${planKey}-${index}`}
            className="ds-text-sm flex items-start gap-2"
          >
            <Check
              className={cn(
                "mt-0.5 size-4 shrink-0",
                featured ? "text-[#9d92ff]" : "text-primary",
              )}
            />
            {feature}
          </li>
        ))}
      </ul>

      <ButtonLink
        href={href}
        variant={featured ? "gradient" : "outline"}
        className="mt-8 h-10 w-full rounded-xl"
      >
        {t(`plans.${planKey}.cta`)}
      </ButtonLink>
    </div>
  );
};

export default PricingCard;
