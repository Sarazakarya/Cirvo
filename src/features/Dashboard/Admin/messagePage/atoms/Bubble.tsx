import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";

interface Props {
  variant?: "other" | "mine";
  children: ReactNode;
}

const Bubble = ({ variant = "other", children }: Props) => (
  <Text
    className={cn(
      "ds-text-sm w-fit max-w-[85%] rounded-xl px-3 py-2 break-words",
      variant === "mine"
        ? "bg-blue-600 !text-white"
        : "bg-white ds-text-primary border border-border",
    )}
  >
    {children}
  </Text>
);

export default Bubble;