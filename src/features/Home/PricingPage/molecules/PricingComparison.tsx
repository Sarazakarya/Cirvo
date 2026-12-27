import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { Plan } from "../types/pricingType";
import { rows } from "../data/PricingData";

const PricingComparison = ({ plans }: { plans: Plan[] }) => {
  const t = useTranslations("home.pricing.comparison");

  return (
    <div className="space-y-6">
      <div className="space-y-2 text-center">
        <Title as="h2" size="2xl" isCenter>
          {t("title")}
        </Title>
        <Text size="sm" isCenter>
          {t("subtitle")}
        </Text>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full min-w-162.5 border-collapse">
          <thead>
            <tr>
              <th className="p-4 text-start">
                <Text size="sm" variant="primary" className="font-semibold">
                  {t("featuresTitle")}
                </Text>
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.key}
                  className={cn(
                    "p-4 text-center",
                    plan.badge && "bg-[#171936] text-white",
                  )}
                >
                  <Text size="sm" variant={plan.badge ? "white" : "primary"}>
                    {plan.name}
                  </Text>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row} className="border-t border-border">
                <td className="px-4 py-3">
                  <Text size="xs" variant="primary">
                    {`rows.${row}`}
                  </Text>
                </td>
                {plans.map((plan) => (
                  <td key={plan.key} className="px-4 py-3 text-center">
                    <Text size="xs" variant="secondary" isCenter>
                      {plan.limits[row] ?? "unlimited"}
                    </Text>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Text size="xs" className="text-muted-foreground">
        {t("note")}
      </Text>
    </div>
  );
};

export default PricingComparison;
