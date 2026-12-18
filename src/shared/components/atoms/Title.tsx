import { cn } from "@/lib/utils/utils";
import React from "react";

interface Props {
  size?: "sm" | "base" | "md" | "lg" | "xl" | "2xl" | "3xl";
  variant?:
    | "primary"
    | "disabled"
    | "secondary"
    | "alt"
    | "white"
    | "black"
    | "purple"
    | "blue"
    | "green"
    | "orange";
  className?: string;
  children: React.ReactNode;
  isCenter?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export default function Title({
  size = "xl",
  variant = "primary",
  className,
  children,
  isCenter = false,
  as: Tag = "h2",
}: Props) {
  const sizes = {
    sm: "ds-text-sm",
    base: "ds-text-base",
    md: "ds-text-md",
    lg: "ds-text-lg",
    xl: "ds-text-xl",
    "2xl": "text-2xl",
    "3xl": "text-3xl",
  };

  const variants = {
    primary: "ds-text-primary",
    disabled: "ds-text-disabled",
    secondary: "ds-text-secondary",
    alt: "ds-text-alt",
    white: "text-white",
    black: "ds-text-black",
    purple: "ds-text-purple",
    blue: "ds-text-blue",
    green: "text-[#16a36a]",
    orange: "text-[#d97706]",
  };

  return (
    <Tag
      className={cn(
        "font-extrabold capitalize",
        sizes[size],
        variants[variant],
        isCenter && "text-center",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
