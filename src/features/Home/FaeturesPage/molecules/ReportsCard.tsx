import { TrendingUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import FeatureCard from "./FeatureCard";
import { reports } from "../data/features";

const ReportsCard = () => {
  const t = useTranslations("features.reports");
  const lastIndex = reports.length - 1;

  return (
    <FeatureCard
      icon={<TrendingUp className="size-4" />}
      title={t("title")}
      description={t("description")}
    >
      <div className="space-y-0.5">
        <div className="flex items-baseline gap-2">
          <span className="ds-text-primary text-3xl font-bold">93%</span>
          <span className="ds-text-success ds-text-xs font-medium">
            ▲ {t("growth")}
          </span>
        </div>
        <p className="ds-text-xs ds-text-secondary">{t("caption")}</p>
      </div>

      <div className="flex h-28 items-end gap-2" dir="ltr" aria-hidden="true">
        {reports.map((height, index) => (
          <span
            key={index}
            className={cn(
              "flex-1 rounded-t-md",
              index === lastIndex ? "bg-[#1e3a8a]" : "bg-[#2f7bff]",
            )}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    </FeatureCard>
  );
};

export default ReportsCard;
