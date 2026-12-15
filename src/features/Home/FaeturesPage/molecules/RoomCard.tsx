import type { ReactNode } from "react";

import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";

interface Props {
  name: string;
  label: ReactNode;
  children: ReactNode;
  highlighted?: boolean;
}

const RoomCard = ({ name, label, children, highlighted = false }: Props) => (
  <div
    className={cn(
      "ds-bg-card min-h-28 rounded-lg border p-3",
      highlighted ? "border-primary" : "border-border",
    )}
  >
    <div className="flex items-center justify-between gap-2">
      <Text size="xs" variant="primary" className="font-medium">
        {name}
      </Text>

      <div className="ds-text-xs ds-text-secondary flex items-center gap-1">
        {label}
      </div>
    </div>

    <div className="mt-3 flex flex-wrap items-center gap-2">{children}</div>
  </div>
);

export default RoomCard;
