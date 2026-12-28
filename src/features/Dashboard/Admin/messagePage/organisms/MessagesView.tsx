"use client";

import { useState } from "react";
import ChatWindow from "./ChatWindow";
import ConversationList from "./ConversationList";
import MessagesSkeleton from "./MessagesSkeleton";
import {
  useConversations,
  useMessages,
  useSendMessage,
} from "../hooks/useMessages";
import Panel from "../../AdminHome/atoms/Panel";

const MessagesView = ({ orgId, myId }: { orgId: string; myId: string }) => {
  const [selectedId, setSelectedId] = useState<string>();

  const conversations = useConversations(orgId);
  const list = conversations.data?.data ?? [];
  const active = list.find((c) => c.id === selectedId) ?? list[0];

  const messages = useMessages(orgId, active?.id);
  const send = useSendMessage(orgId, active?.id);

  if (conversations.isPending) return <MessagesSkeleton />;

  return (
    <Panel className="flex h-[calc(100vh-13rem)] min-h-[34rem] flex-col overflow-hidden p-0! md:flex-row">
      <ConversationList
        conversations={list}
        activeId={active?.id}
        onSelect={setSelectedId}
      />

      <ChatWindow
        myId={myId}
        title={active?.other?.name ?? active?.name ?? ""}
        isChannel={!!active && active.kind !== "direct"}
        messages={messages.data?.data ?? []}
        isLoading={messages.isLoading}
        onSend={(text: string) => {
          if (active && text.trim()) send.mutate(text.trim());
        }}
      />
    </Panel>
  );
};

export default MessagesView;
