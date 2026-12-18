import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import { formatClock } from "@/features/Dashboard/Admin/attendancePage/data/date";
import { NEXT_SESSION } from "../data/mentorHome";

const SessionPill = ({ className }: { className?: string }) => {
  const t = useTranslations("dashboard.shell");
  const locale = useLocale();

  return (
    <span
      className={cn(
        "ds-bg-brand-soft ds-text-brand ds-text-xs items-center gap-2 rounded-full px-3 py-1.5 font-medium whitespace-nowrap",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {t("sessionPill", { time: formatClock(NEXT_SESSION.start, locale) })}
    </span>
  );
};

export default SessionPill;
