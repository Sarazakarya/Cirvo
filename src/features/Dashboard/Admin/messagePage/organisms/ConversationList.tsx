import { useTranslations } from "next-intl";
import ConversationGroup from "../molecules/ConversationGroup";
import { channel, directChat, Sender_color } from "../data/messages";
import ConversationItem from "../molecules/ConversationItem";
import SolidAvatar from "../../AdminHome/atoms/SolidAvatar";

interface Props {
  activeId: string;
  onSelect: (id: string) => void;
}
const ConversationList = ({ activeId, onSelect }: Props) => {
  const t = useTranslations("dashboard.messages");
  const tp = useTranslations("dashboard.people");

  return (
    <nav
      aria-label={t("conversations")}
      className="max-h-52 shrink-0 space-y-4 overflow-y-auto border-b border-border p-3 md:max-h-none md:w-60 md:border-e md:border-b-0"
    >
      <ConversationGroup label={t("channels")}>
        {channel.map((channel) => (
          <li key={channel.id}>
            <ConversationItem
              label={t(`channelNames.${channel.id}`)}
              leading={<span className="ds-text-secondary">#</span>}
              active={channel.id === activeId}
              onSelect={() => onSelect(channel.id)}
            />
          </li>
        ))}
      </ConversationGroup>

      <ConversationGroup label={t("directMessages")}>
        {directChat.map((chat) => (
          <li key={chat.id}>
            <ConversationItem
              label={tp(`${chat.person}.name`)}
              leading={
                <SolidAvatar
                  initials={tp(`${chat.person}.initials`)}
                  colorClass={Sender_color[chat.person]}
                  className="size-6 text-[9px]"
                />
              }
              active={chat.id === activeId}
              onSelect={() => onSelect(chat.id)}
            />
          </li>
        ))}
      </ConversationGroup>
    </nav>
  );
};

export default ConversationList;
