import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/utils";
import { AccessLinkStatus } from "../types/ccessLink.types";
import { DOT_STYLES, STATUS_STYLES } from "../data/utils";

interface Props {
  status: AccessLinkStatus;
  label: string;
}

const LinkStatusBadge = ({ status, label }: Props) => {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
        STATUS_STYLES[status],
      )}
    >
      <span className={cn("size-1.5 rounded-full", DOT_STYLES[status])} />
      {label}
    </Badge>
  );
};

export default LinkStatusBadge;
