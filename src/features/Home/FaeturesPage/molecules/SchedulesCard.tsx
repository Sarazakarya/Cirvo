import { Calendar } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import FeatureCard from "./FeatureCard";
import { schedule } from "../data/features";

const SchedulesCard = () => {
  const t = useTranslations("features.schedules");
  const days = t.raw("days") as string[];

  return (
    <FeatureCard
      icon={<Calendar className="size-4" />}
      title={t("title")}
      description={t("description")}
    >
      <div className="mt-2 flex justify-between gap-2" dir="ltr">
        {schedule.map((bar, index) => (
          <div key={index} className="flex flex-col items-center gap-2">
            <div className="flex h-16 items-end">
              <span
                className={cn("w-5 rounded-md", bar.color)}
                style={{ height: `${bar.height}px` }}
              />
            </div>
            <span className="ds-text-xs ds-text-secondary">{days[index]}</span>
          </div>
        ))}
      </div>
    </FeatureCard>
  );
};

export default SchedulesCard;
