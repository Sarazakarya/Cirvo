import SolidAvatar from "@/features/Dashboard/Admin/AdminHome/atoms/SolidAvatar";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import type { ReactNode } from "react";

interface Props {
  name: string;
  initials: string;
  colorClass: string;
  detail: string;
  chip: ReactNode;
}

const FollowUpItem = ({ name, initials, colorClass, detail, chip }: Props) => (
  <li className="flex items-center gap-3 border-b border-border py-3 last:border-b-0">
    <SolidAvatar
      initials={initials}
      colorClass={colorClass}
      className="size-8 text-[11px]"
    />

    <div className="min-w-0 flex-1">
      <Title as="h4" size="sm" variant="primary" className="font-medium">
        {name}
      </Title>

      <Text size="xs" variant="secondary">
        {detail}
      </Text>
    </div>

    {chip}
  </li>
);

export default FollowUpItem;
