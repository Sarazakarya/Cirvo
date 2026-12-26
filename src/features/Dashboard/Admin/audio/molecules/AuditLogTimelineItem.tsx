"use client";

import { useLocale } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { AuditLog } from "../types/AuditLogType";

const label = (key: string) => key.replaceAll("_", " ");

const format = (value: unknown) => {
  if (value === null || value === undefined) return "—";
  return typeof value === "object" ? JSON.stringify(value) : String(value);
};

const getChanges = ({ before, after }: AuditLog) =>
  before && after
    ? Object.keys(after).filter(
        (key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]),
      )
    : [];

interface Props {
  log: AuditLog;
  isLast: boolean;
}

const AuditLogTimelineItem = ({ log, isLast }: Props) => {
  const locale = useLocale();
  const [target, verb = ""] = log.action.split(".");

  return (
    <div className="relative flex gap-4 pb-6 last:pb-0">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute start-[5px] top-3.5 bottom-0 w-px bg-[#bfdbfe] dark:bg-[#1e3a5f]"
        />
      )}
      <span
        aria-hidden="true"
        className="relative z-10 mt-1 size-[11px] shrink-0 rounded-full border-2 border-[#3b82f6] bg-white dark:bg-[#121631]"
      />

      <div className="min-w-0 flex-1 space-y-1">
        <Title as="h3" size="sm" variant="primary" className="leading-snug">
          {`${log.actor?.name ?? "System"} ${label(verb)} ${label(target)}`}
        </Title>

        <Text size="xs" variant="secondary">
          {new Date(log.created_at).toLocaleString(locale, {
            dateStyle: "medium",
            timeStyle: "short",
          })}
        </Text>

        {log.reason && (
          <Text size="xs" variant="secondary">
            {`Reason: ${log.reason}`}
          </Text>
        )}

        {getChanges(log).map((key) => (
          <div key={key} className="flex flex-wrap items-center gap-2 pt-1">
            <Text size="xs" variant="secondary">
              {label(key)}
            </Text>
            <span
              dir="ltr"
              className="max-w-full rounded-md bg-[#fee2e2] px-2 py-0.5 text-[11px] font-medium break-all text-[#b91c1c] line-through dark:bg-[#451a1a] dark:text-[#f87171]"
            >
              {format(log.before?.[key])}
            </span>
            <span
              dir="ltr"
              className="max-w-full rounded-md bg-[#dcfce7] px-2 py-0.5 text-[11px] font-medium break-all text-[#15803d] dark:bg-[#143524] dark:text-[#4ade80]"
            >
              {format(log.after?.[key])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AuditLogTimelineItem;
