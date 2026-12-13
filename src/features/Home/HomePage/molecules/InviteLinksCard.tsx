import { Link2 } from "lucide-react";
import { useTranslations } from "next-intl";
import StatusChip from "../atoms/StatusChip";

const LINKS = [
  { key: "room", status: "active" },
  { key: "webinar", status: "active" },
  { key: "workshop", status: "active" },
  { key: "onboarding", status: "expired" },
] as const;

// example list of invite links
const InviteLinksCard = () => {
  const t = useTranslations("home.links");

  return (
    <div className="ds-bg-brand-soft rounded-3xl p-4 sm:p-6">
      <ul className="ds-bg-card divide-y divide-border rounded-2xl px-4 shadow-sm sm:px-5">
        {LINKS.map((link) => (
          <li key={link.key} className="flex items-center gap-3 py-3">
            <span className="ds-bg-muted ds-text-secondary flex size-9 shrink-0 items-center justify-center rounded-lg">
              <Link2 className="size-4" />
            </span>
            <p className="ds-text-sm ds-text-primary min-w-0 flex-1 truncate font-medium">
              {t(`items.${link.key}`)}
            </p>
            <StatusChip
              variant={link.status === "active" ? "success" : "warning"}
            >
              {t(`card.${link.status}`)}
            </StatusChip>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InviteLinksCard;
