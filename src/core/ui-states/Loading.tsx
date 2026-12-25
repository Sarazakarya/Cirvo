"use client";

import { LayoutDashboard } from "lucide-react";
import { useTranslations } from "next-intl";

export default function DashboardLoading({
  className = "min-h-screen",
}: {
  className?: string;
}) {
  const t = useTranslations("loading");

  return (
    <div
      role="status"
      className={`bg-background flex flex-col items-center justify-center px-6 py-10 text-center ${className}`}
    >
      <div className="relative mb-6 animate-bounce">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 shadow-sm dark:bg-blue-950">
          <LayoutDashboard
            className="h-12 w-12 text-blue-500"
            strokeWidth={1.4}
          />
        </div>

        <span className="absolute -right-1 -top-1 h-4 w-4 animate-ping rounded-full bg-blue-400" />
      </div>
    </div>
  );
}
