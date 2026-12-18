import { Video } from "lucide-react";

// Blue square with a camera
const FileIcon = () => {
  return (
    <span className="ds-bg-info-soft ds-text-info flex size-8 shrink-0 items-center justify-center rounded-lg">
      <Video className="size-4" />
    </span>
  );
};

export default FileIcon;
