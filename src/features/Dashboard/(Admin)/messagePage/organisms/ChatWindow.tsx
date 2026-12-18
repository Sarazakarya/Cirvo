import ChatHeader from "../molecules/ChatHeader";
import MessageInput from "../molecules/MessageInput";
import MessageList from "../molecules/MessageList";
import { ChatMessage } from "../types/messages";


interface Props {
  title: string;
  isChannel: boolean;
  messages: ChatMessage[];
  onSend: (text: string) => void;
}

const ChatWindow = ({ title, isChannel, messages, onSend }: Props) => (
  <div className="flex min-h-0 min-w-0 flex-1 flex-col">
    <ChatHeader title={title} isChannel={isChannel} />
    <MessageList messages={messages} />
    <MessageInput onSend={onSend} />
  </div>
);

export default ChatWindow;
