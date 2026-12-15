import { CalendarCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import StatusChip from "../../HomePage/atoms/StatusChip";
import FeatureCard from "./FeatureCard";
import { attendence } from "../data/features";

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
        {attendence.map((event) => (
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

            <Text size="xs" variant="primary">
              {t(`events.${event.key}.label`)}
            </Text>

            <Text size="xs" variant="secondary" className="shrink-0">
              {t(`events.${event.key}.time`)}
            </Text>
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
