import { cn } from "@/lib/utils/utils";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import type { MentorSessionItem } from "../types/MentorAttendanceType";
import { badgeStyleMap } from "../data/utils";

interface Props {
  session: MentorSessionItem;
  statusLabel: string;
}

const RecentSessionItem = ({ session, statusLabel }: Props) => {
  return (
    <div className="flex items-center justify-between gap-4 py-4 first:pt-2 last:pb-0">
      <div className="min-w-0">
        <Title
          as="h3"
          size="sm"
          variant="primary"
          className="truncate font-semibold"
        >
          {session.title}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1 text-[11px]">
          {session.date}
        </Text>
      </div>

      <span
        className={cn(
          "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
          badgeStyleMap[session.status],
        )}
      >
        <span className="size-1.5 rounded-full bg-current" />
        {statusLabel}
      </span>
    </div>
  );
};

export default RecentSessionItem;
