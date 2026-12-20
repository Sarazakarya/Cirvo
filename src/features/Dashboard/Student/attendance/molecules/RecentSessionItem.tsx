"use client";

import { cn } from "@/lib/utils/utils";

import Text from "@/shared/components/atoms/Text";

import { badgeClasses } from "../data/utils";
import { RecentSessionItem as RecentSessionItemType } from "../types/StudentAttendanceReviewType";

interface RecentSessionItemProps {
  session: RecentSessionItemType;
  title: string;
  statusLabel: string;
  reviewRequestLabel: string;
  reviewSentLabel: string;
  lateMinutesLabel?: string;
  onRequestReview: () => void;
}

const RecentSessionItem = ({
  session,
  title,
  statusLabel,
  reviewRequestLabel,
  reviewSentLabel,
  lateMinutesLabel,
  onRequestReview,
}: RecentSessionItemProps) => {
  const isLate = session.status === "late" && session.lateMinutes;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1">
      <div className="min-w-0">
        <Text size="xs" variant="primary" className="font-semibold">
          {title}
        </Text>

        <Text size="xs" variant="secondary" className="mt-0.5 text-[11px]">
          {session.dateLabel}
        </Text>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {isLate ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#faebd7] px-2.5 py-0.5 text-[11px] font-medium text-[#b45309]">
            <span className="size-1.5 rounded-full bg-current" />
            {lateMinutesLabel}
          </span>
        ) : (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
              badgeClasses[session.status],
            )}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {statusLabel}
          </span>
        )}

        {session.reviewRequestSent ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5efff] px-2.5 py-0.5 text-[11px] font-medium text-[#2563eb]">
            <span className="size-1.5 rounded-full bg-current" />
            {reviewSentLabel}
          </span>
        ) : (
          <button
            type="button"
            onClick={onRequestReview}
            className="ds-text-secondary hover:text-[#2563eb] text-[11px] font-medium transition"
          >
            {reviewRequestLabel}
          </button>
        )}
      </div>
    </div>
  );
};

export default RecentSessionItem;
