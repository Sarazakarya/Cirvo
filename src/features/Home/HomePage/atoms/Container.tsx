import type { ReactNode } from "react";
import { cn } from "@/lib/utils/utils";

interface Props {
  children: ReactNode;
  className?: string;
}

const Container = ({ children, className }: Props) => (
  <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6", className)}>{children}</div>
);

export default Container;
