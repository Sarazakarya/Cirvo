import type { ReactNode } from "react";
import AccentBar from "./AccentBar";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

interface Props {
  title: string;
  slot: string;
  barClass: string;
  chip: ReactNode;
}

const SessionItem = ({ title, slot, barClass, chip }: Props) => (
  <li className="flex items-center gap-3 border-b border-border py-3 last:border-b-0">
    <AccentBar colorClass={barClass} />

    <div className="min-w-0 flex-1">
      <Title as="h4" size="sm" variant="primary" className="font-medium">
        {title}
      </Title>

      <Text size="xs" variant="secondary">
        {slot}
      </Text>
    </div>

    {chip}
  </li>
);

export default SessionItem;
