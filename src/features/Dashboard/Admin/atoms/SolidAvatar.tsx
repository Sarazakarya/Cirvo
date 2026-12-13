import { cn } from "@/lib/utils/utils";

interface Props {
  initials: string;
  colorClass: string;
  className?: string;
}

const SolidAvatar = ({ initials, colorClass, className }: Props) => (
  <span
    className={cn(
      "flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white",
      colorClass,
      className,
    )}
  >
    {initials}
  </span>
);

export default SolidAvatar;
