import ChatHeader from "../molecules/ChatHeader";
import MessageInput from "../molecules/MessageInput";
import MessageList from "../molecules/MessageList";
import { Message } from "../types/messages";
import { MessageListSkeleton } from "./MessagesSkeleton";

interface Props {
  myId: string;
  title: string;
  isChannel: boolean;
  messages: Message[];
  isLoading: boolean;
  onSend: (text: string) => void;
}

const ChatWindow = ({
  myId,
  title,
  isChannel,
  messages,
  isLoading,
  onSend,
}: Props) => (
  <div className="flex min-h-0 min-w-0 flex-1 flex-col">
    <ChatHeader title={title} isChannel={isChannel} />
    {isLoading ? (
      <MessageListSkeleton />
    ) : (
      <MessageList messages={messages} myId={myId} />
    )}
    <MessageInput onSend={onSend} />
  </div>
);

export default ChatWindow;
