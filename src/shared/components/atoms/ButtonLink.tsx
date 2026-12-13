import Link from "next/link";
import { cn } from "@/lib/utils/utils";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "default" | "ghost" | "outline" | "gradient";
  className?: string;
  size?: "sm" | "lg";
  onClick?: () => void;
};

const ButtonLink = ({
  href,
  children,
  variant = "default",
  className,
  size = "lg",
  onClick,
}: Props) => {
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    outline: "border border-border hover:bg-accent",
    gradient:
      "bg-linear-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-white hover:opacity-90",
  };

  const sizes = {
    sm: "h-9 px-3",
    lg: "h-10 px-4",
  };

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      {children}
    </Link>
  );
};

export default ButtonLink;
