import SolidAvatar from "../../AdminHome/atoms/SolidAvatar";
import Bubble from "../atoms/Bubble";
import Text from "@/shared/components/atoms/Text";

interface Props {
  own: boolean;
  name: string;
  initials: string;
  colorClass: string;
  time: string;
  text: string;
}

const MessageItem = ({
  own,
  name,
  initials,
  colorClass,
  time,
  text,
}: Props) => {
  if (own) {
    return (
      <li className="flex flex-col items-end gap-1">
        <Bubble variant="mine">{text}</Bubble>
        <Text className="ds-text-xs ds-text-secondary">{time}</Text>
      </li>
    );
  }

  return (
    <li className="flex items-start gap-3">
      <SolidAvatar
        initials={initials}
        colorClass={colorClass}
        className="size-7 text-[10px]"
      />

      <div className="min-w-0 flex-1 space-y-1">
        <Text className="ds-text-xs">
          <span className="ds-text-secondary">{time}</span>{" "}
          <span className="ds-text-primary font-semibold">{name}</span>
        </Text>

        <Bubble>{text}</Bubble>
      </div>
    </li>
  );
};

export default MessageItem;
