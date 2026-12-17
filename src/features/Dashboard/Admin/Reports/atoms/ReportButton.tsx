import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

const ReportButton = ({ children, variant = "primary", className = "", ...props }: Props) => {
  const styles =
    variant === "primary"
      ? "bg-[#6254e7] text-white hover:bg-[#5144d2]"
      : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50";

  return (
    <button
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default ReportButton;
