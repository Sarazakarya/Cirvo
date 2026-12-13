import { useTranslations } from "next-intl";
import GlassPanel from "../atoms/GlassPanel";
import { cuurentroom } from "../data/virtualOffice";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface Props {
  className?: string;
}

const RoomIndicator = ({ className }: Props) => {
  const t = useTranslations("dashboard.virtualOffice");

  return (
    <GlassPanel className={className}>
      <div className="px-3 py-2">
        <Text size="xs" variant="white">
          {t("youAreIn")}
        </Text>

        <Title as="h3" size="sm" variant="white">
          {t(`rooms.${cuurentroom}`)}
        </Title>
      </div>
    </GlassPanel>
  );
};

export default RoomIndicator;