import Title from "@/shared/components/atoms/Title";

interface Props {
  title: string;
  isChannel: boolean;
}

const ChatHeader = ({ title, isChannel }: Props) => (
  <header className="border-b border-border px-4 py-3">
    <Title className="ds-text-sm ds-text-primary font-semibold">
      {isChannel && <span className="ds-text-secondary">#</span>} {title}
    </Title>
  </header>
);

export default ChatHeader;