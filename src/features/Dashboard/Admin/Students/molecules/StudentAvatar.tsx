import { cn } from "@/lib/utils/utils";

interface Props {
  initials: string;
  face?: string | null;
  color?: string | null;
  className?: string;
}

const StudentAvatar = ({ initials, face, color, className }: Props) => (
  <div
    className={cn(
      "bg-primary flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
      className,
    )}
    style={color ? { backgroundColor: color } : undefined}
  >
    {face || initials}
  </div>
);

export default StudentAvatar;
