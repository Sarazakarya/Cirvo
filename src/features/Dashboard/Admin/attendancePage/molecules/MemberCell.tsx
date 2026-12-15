import SolidAvatar from "../../atoms/SolidAvatar";
import Text from "@/shared/components/atoms/Text";

interface Props {
  name: string;
  initials: string;
  colorClass: string;
  role: string;
}

const MemberCell = ({ name, initials, colorClass, role }: Props) => (
  <div className="flex items-center gap-2.5">
    <SolidAvatar
      initials={initials}
      colorClass={colorClass}
      className="size-7 text-[10px]"
    />

    <div className="min-w-0">
      <Text className="ds-text-xs ds-text-primary truncate font-semibold">
        {name}
      </Text>

      <Text className="ds-text-xs ds-text-secondary">
        {role}
      </Text>
    </div>
  </div>
);

export default MemberCell;