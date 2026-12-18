"use client";
import { useTranslations } from "next-intl";
import ChatWindow from "./ChatWindow";
import ConversationList from "./ConversationList";
import { channel, directChat } from "../data/messages";
import { useChat } from "../hooks/useChat";
import Panel from "../../AdminHome/atoms/Panel";

const MessagesView = () => {
  const t = useTranslations("dashboard.messages");
  const tp = useTranslations("dashboard.people");
  const { activeId, setActiveId, activeMessages, sendMessage } = useChat();

  const isChannel = channel.some((channel) => channel.id === activeId);
  const directChats = directChat.find((chat) => chat.id === activeId);

  const title = directChats
    ? tp(`${directChats.person}.name`)
    : t(`channelNames.${activeId}`);

  return (
    <Panel className="flex h-[calc(100vh-13rem)] min-h-[34rem] flex-col overflow-hidden p-0! md:flex-row">
      <ConversationList activeId={activeId} onSelect={setActiveId} />

      <ChatWindow
        title={title}
        isChannel={isChannel}
        messages={activeMessages}
        onSend={sendMessage}
      />
    </Panel>
  );
};

export default MessagesView;
