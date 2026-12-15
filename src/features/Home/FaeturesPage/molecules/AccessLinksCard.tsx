import { Globe, KeyRound, Link2 } from "lucide-react";
import { useTranslations } from "next-intl";
import FeatureCard from "./FeatureCard";
import { access } from "../data/features";

const ICONS = {
  private: <Link2 className="size-3.5" />,
  guest: <Globe className="size-3.5" />,
  passwordless: <KeyRound className="size-3.5" />,
};

const AccessLinksCard = () => {
  const t = useTranslations("features.access");

  return (
    <FeatureCard
      icon={<Link2 className="size-4" />}
      title={t("title")}
      description={t("description")}
    >
      <ul className="space-y-2">
        {access.map((key) => (
          <li
            key={key}
            className="ds-bg-muted flex items-center gap-2.5 rounded-lg border border-border px-3 py-2"
          >
            <span className="ds-text-secondary">{ICONS[key]}</span>
            <span className="ds-text-xs ds-text-primary flex-1 font-medium">
              {t(`${key}.name`)}
            </span>
            <span className="ds-text-xs ds-text-secondary">
              {t(`${key}.meta`)}
            </span>
          </li>
        ))}
      </ul>
    </FeatureCard>
  );
};

export default AccessLinksCard;
