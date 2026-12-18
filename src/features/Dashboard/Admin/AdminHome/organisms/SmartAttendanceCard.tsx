import { CalendarCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import StatusChip from "@/features/Home/HomePage/atoms/StatusChip";
import { ATTENDANCE_EVENTS } from "../data/features";
import FeatureCard from "../molecules/FeatureCard";

const DOT_COLOR = {
  info: "bg-[var(--color-info)]",
  danger: "bg-[var(--color-danger)]",
};

const SmartAttendanceCard = () => {
  const t = useTranslations("features.attendance");

  return (
    <FeatureCard
      icon={<CalendarCheck className="size-4" />}
      title={t("title")}
      description={t("description")}
    >
      <ol className="ms-1 space-y-3 border-s border-border ps-4">
        {ATTENDANCE_EVENTS.map((event) => (
          <li
            key={event.key}
            className="relative flex items-start justify-between gap-3"
          >
            <span
              className={cn(
                "absolute top-1.5 -inset-s-5.25 size-2 rounded-full",
                DOT_COLOR[event.tone],
              )}
            />
            <span className="ds-text-xs ds-text-primary">
              {t(`events.${event.key}.label`)}
            </span>
            <span className="ds-text-xs ds-text-secondary shrink-0">
              {t(`events.${event.key}.time`)}
            </span>
          </li>
        ))}
      </ol>

      <div>
        <StatusChip variant="success">{t("status")}</StatusChip>
      </div>
    </FeatureCard>
  );
};

export default SmartAttendanceCard;
