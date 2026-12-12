import { Cloud } from "lucide-react";
import { useTranslations } from "next-intl";

import Text from "@/shared/components/atoms/Text";
import StatusChip from "../../HomePage/atoms/StatusChip";
import FeatureCard from "./FeatureCard";

const DriveCard = () => {
  const t = useTranslations("features.drive");

  return (
    <FeatureCard
      icon={<Cloud className="size-4" />}
      title={t("title")}
      description={t("description")}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Text size="xs" variant="primary">
            {t("standup")}
          </Text>

          <StatusChip variant="success">{t("uploaded")}</StatusChip>
        </div>

        <div className="flex items-center justify-between gap-2">
          <Text size="xs" variant="primary">
            {t("critique")}
          </Text>

          <StatusChip variant="info">{t("uploading")}</StatusChip>
        </div>
      </div>

      <div className="ds-bg-muted h-1.5 rounded-full">
        <div className="h-full w-3/5 rounded-full bg-linear-to-r from-[#7c6cf0] to-[#2f9bff]" />
      </div>
    </FeatureCard>
  );
};

export default DriveCard;
