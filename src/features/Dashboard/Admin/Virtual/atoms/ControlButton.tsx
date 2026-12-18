
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  icon: ReactNode;
  label: string;
  pressed?: boolean;
  danger?: boolean;
  onClick?: () => void;
}

const ControlButton = ({
  icon,
  label,
  pressed = false,
  danger = false,
  onClick,
}: Props) => {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "flex size-9 items-center justify-center rounded-lg text-white transition-colors",
        {
          "bg-[#dc2626] hover:bg-[#b91c1c]": danger,
          "bg-white/30": !danger && pressed,
          "bg-white/10 hover:bg-white/20": !danger && !pressed,
        },
      )}
    >
      {icon}
    </button>
  );
};

export default ControlButton;
