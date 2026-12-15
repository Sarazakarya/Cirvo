import { useTranslations } from "next-intl";
import GlassPanel from "../atoms/GlassPanel";
import Text from "@/shared/components/atoms/Text";

interface Props {
  className?: string;
}

const StageHint = ({ className }: Props) => {
  const t = useTranslations("dashboard.virtualOffice");

  return (
    <GlassPanel className={className}>
      <Text size="xs" variant="white" className="p-3 leading-relaxed">
        {t("hint")}
      </Text>
    </GlassPanel>
  );
};

export default StageHint;