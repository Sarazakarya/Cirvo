import { Fragment } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";
import { comparisonGroups, plans } from "../data/PricingData";


const PricingComparison = () => {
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
              <th className="w-[40%] p-4 text-start">
                <Text size="sm" variant="primary" className="font-semibold">
                  {t("featuresTitle")}
                </Text>

                <Text size="xs">{t("monthlyBilling")}</Text>
              </th>

              {plans.map((plan) => (
                <th
                  key={plan}
                  className={cn(
                    "w-[20%] p-4 text-center",
                    plan === "academy" && "bg-[#171936] text-white",
                  )}
                >
                  {plan === "academy" && (
                    <Text size="xs" variant="white" className="mb-1">
                      {t("mostPopular")}
                    </Text>
                  )}

                  <Text
                    size="sm"
                    variant={plan === "academy" ? "white" : "primary"}
                    className="font-semibold"
                  >
                    {t(`plans.${plan}.name`)}
                  </Text>

                  <Text
                    size="xs"
                    variant={plan === "academy" ? "white" : "secondary"}
                  >
                    {t(`plans.${plan}.price`)}
                  </Text>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {comparisonGroups.map((group) => (
              <Fragment key={group.key}>
                <tr>
                  <td colSpan={4} className="ds-bg-muted px-4 py-2">
                    <Text size="xs" variant="primary" className="font-semibold">
                      {t(`groups.${group.key}`)}
                    </Text>
                  </td>
                </tr>

                {group.rows.map((row) => (
                  <tr key={row} className="border-t border-border">
                    <td className="px-4 py-3">
                      <Text size="xs" variant="primary">
                        {t(`features.${row}`)}
                      </Text>
                    </td>

                    {plans.map((plan) => (
                      <td
                        key={plan}
                        className={cn(
                          "px-4 py-3 text-center",
                          plan === "academy" && "bg-muted/70",
                        )}
                      >
                        <Text size="xs" variant="secondary" isCenter>
                          {t(`values.${row}.${plan}`)}
                        </Text>
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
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
