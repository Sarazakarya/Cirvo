"use client";

import { useTranslations } from "next-intl";

import { AuditLogItem } from "../types/AuditLogType";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface AuditLogTimelineItemProps {
  item: AuditLogItem;
  isLast: boolean;
}

const AuditLogTimelineItem = ({ item, isLast }: AuditLogTimelineItemProps) => {
  const t = useTranslations("dashboard.auditLog");

  const displayTime = item.timeKey ? t(item.timeKey) : item.staticTime;

  const fromValue = item.diff?.translateValues
    ? t(`values.${item.diff.from}`)
    : item.diff?.from;

  const toValue = item.diff?.translateValues
    ? t(`values.${item.diff.to}`)
    : item.diff?.to;

  return (
    <div className="relative flex gap-4 pb-6 last:pb-0">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute top-3.5 bottom-0 left-[5px] w-px bg-[#bfdbfe] dark:bg-[#1e3a5f] rtl:right-[5px] rtl:left-auto"
        />
      )}

      <span
        aria-hidden="true"
        className="relative z-10 mt-1 size-[11px] shrink-0 rounded-full border-2 border-[#3b82f6] bg-white dark:bg-[#121631]"
      />

      <div className="min-w-0 flex-1 space-y-1">
        <Title as="h3" size="sm" variant="primary" className="leading-snug">
          {t(`items.${item.key}.title`)}
        </Title>

        <Text size="xs" variant="secondary">
          {displayTime}
        </Text>

        {item.hasReason && (
          <Text size="xs" variant="secondary">
            {t(`items.${item.key}.reason`)}
          </Text>
        )}

        {item.diff && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span
              dir="ltr"
              className="inline-flex items-center rounded-md bg-[#fee2e2] px-2 py-0.5 text-[11px] font-medium text-[#b91c1c] line-through dark:bg-[#451a1a] dark:text-[#f87171]"
            >
              {fromValue}
            </span>

            <span
              dir="ltr"
              className="inline-flex items-center rounded-md bg-[#dcfce7] px-2 py-0.5 text-[11px] font-medium text-[#15803d] dark:bg-[#143524] dark:text-[#4ade80]"
            >
              {toValue}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditLogTimelineItem;
