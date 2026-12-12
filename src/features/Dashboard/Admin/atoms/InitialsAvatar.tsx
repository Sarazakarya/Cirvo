import { cn } from "@/lib/utils/utils";

const TONES = {
  purple: "bg-[#ddd6ff] text-[#4b3fd0]",
  teal: "bg-[#c8f0ec] text-[#0f766e]",
  orange: "bg-[#ffe3c4] text-[#b45309]",
  blue: "bg-[#d6e6ff] text-[#1d4ed8]",
  pink: "bg-[#ffd9e8] text-[#be185d]",
};

export type AvatarTone = keyof typeof TONES;

interface Props {
  initials: string;
  tone?: AvatarTone;
  className?: string;
}

// colored circle with two letters
const InitialsAvatar = ({ initials, tone = "purple", className }: Props) => (
  <span
    className={cn(
      "flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold",
      TONES[tone],
      className,
    )}
  >
    {initials}
  </span>
);

export default InitialsAvatar;
