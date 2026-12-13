import { Globe, Link2, LockKeyhole, User } from "lucide-react";
import { useTranslations } from "next-intl";
import StatusChip from "../atoms/StatusChip";
import Text from "@/shared/components/atoms/Text";

const LINKS = [
  { key: "workspace", icon: Link2 },
  { key: "guest", icon: Globe },
  { key: "invitation", icon: User },
  { key: "passwordless", icon: LockKeyhole },
] as const;

const AccessLinksCard = () => {
  const t = useTranslations("home.links");

  return (
    <div className="ds-panel-lavender rounded-3xl p-4 sm:p-6">
      <ul className="ds-bg-card space-y-3 rounded-2xl p-4 shadow-sm sm:p-5">
        {LINKS.map(({ key, icon: Icon }) => (
          <li
            key={key}
            className="bg-muted border-border flex items-center gap-3 rounded-xl border p-3"
          >
            <Icon className="ds-text-brand size-4 shrink-0" />

            <div className="min-w-0 flex-1 space-y-0.5">
              <Text size="sm" variant="primary" className="font-medium">
                {t(`items.${key}.title`)}
              </Text>
              <Text size="xs">{t(`items.${key}.meta`)}</Text>
            </div>

            <StatusChip variant="success">{t("active")}</StatusChip>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AccessLinksCard;
