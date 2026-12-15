import { useTranslations } from "next-intl";
import MessagesView from "../organisms/MessagesView";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const MessagesTemplate = () => {
  const t = useTranslations("dashboard.messages");

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="space-y-1">
        <Title className="ds-text-primary text-2xl font-bold">
          {t("title")}
        </Title>

        <Text className="ds-text-sm ds-text-secondary">
          {t("subtitle")}
        </Text>
      </div>

      <MessagesView />
    </div>
  );
};

export default MessagesTemplate;