import { useTranslations } from "next-intl";
import MessagesView from "../organisms/MessagesView";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const MessagesTemplate = ({ orgId, myId }: { orgId: string; myId: string }) => {
  const t = useTranslations("dashboard.messages");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Title as="h1" size="2xl" variant="primary">
          {t("title")}
        </Title>

        <Text className="ds-text-sm ds-text-secondary">{t("subtitle")}</Text>
      </div>

      <MessagesView orgId={orgId} myId={myId} />
    </div>
  );
};

export default MessagesTemplate;