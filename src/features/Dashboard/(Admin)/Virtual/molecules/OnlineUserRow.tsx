import SolidAvatar from "../../AdminHome/atoms/SolidAvatar";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface Props {
  name: string;
  initials: string;
  colorClass: string;
  room: string;
}

const OnlineUserRow = ({ name, initials, colorClass, room }: Props) => (
  <li className="flex items-center gap-2.5">
    <SolidAvatar
      initials={initials}
      colorClass={colorClass}
      className="size-7 text-[10px]"
    />

    <div className="min-w-0">
      <Title as="h3" size="sm" className="truncate">
        {name}
      </Title>

      <Text size="xs" variant="white">
        {room}
      </Text>
    </div>
  </li>
);

export default OnlineUserRow;
