import { useTranslations } from "next-intl";
import ConversationGroup from "../molecules/ConversationGroup";
import ConversationItem from "../molecules/ConversationItem";
import SolidAvatar from "../../AdminHome/atoms/SolidAvatar";
import { Conversation } from "../types/messages";

interface Props {
  conversations: Conversation[];
  activeId?: string;
  onSelect: (id: string) => void;
}

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

const ConversationList = ({ conversations, activeId, onSelect }: Props) => {
  const t = useTranslations("dashboard.messages");

  const channels = conversations.filter((c) => c.kind !== "direct");
  const directs = conversations.filter((c) => c.kind === "direct");

  return (
    <nav
      aria-label={t("conversations")}
      className="max-h-52 shrink-0 space-y-4 overflow-y-auto border-b border-border p-3 md:max-h-none md:w-60 md:border-e md:border-b-0"
    >
      <ConversationGroup label={t("channels")}>
        {channels.map((c) => (
          <li key={c.id}>
            <ConversationItem
              label={c.name ?? c.kind}
              leading={<span className="ds-text-secondary">#</span>}
              active={c.id === activeId}
              onSelect={() => onSelect(c.id)}
            />
          </li>
        ))}
      </ConversationGroup>

      <ConversationGroup label={t("directMessages")}>
        {directs.map((c) => {
          const name = c.other?.name ?? c.name ?? "";

          return (
            <li key={c.id}>
              <ConversationItem
                label={name}
                leading={
                  <SolidAvatar
                    initials={getInitials(name)}
                    colorClass="bg-primary"
                    className="size-6 text-[9px]"
                  />
                }
                active={c.id === activeId}
                onSelect={() => onSelect(c.id)}
              />
            </li>
          );
        })}
      </ConversationGroup>
    </nav>
  );
};

export default ConversationList;
