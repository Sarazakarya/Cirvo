import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils/utils";
import type { UploadStatus } from "../types/RecordingType";

const COLORS: Record<UploadStatus, string> = {
  uploaded: "bg-green-500/10 text-green-600 border-transparent",
  uploading: "bg-blue-500/10 text-blue-600 border-transparent",
  retrying: "bg-orange-500/10 text-orange-600 border-transparent",
  failed: "bg-red-500/10 text-red-600 border-transparent",
  queued: "bg-sky-500/10 text-sky-600 border-transparent",
};

interface Props {
  status: UploadStatus;
  label: string;
}

const UploadStatusBadge = ({ status, label }: Props) => (
  <Badge
    className={cn(
      "gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
      COLORS[status],
    )}
  >
    <span className="size-1.5 rounded-full bg-current" />
    {label}
  </Badge>
);

export default UploadStatusBadge;
