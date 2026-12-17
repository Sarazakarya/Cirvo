"use client";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function MembersSearch({ value, onChange }: Props) {
  const t = useTranslations("dashboard.members");

  return (
    <div className="relative w-full md:max-w-sm">
      <Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />

      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t("searchPlaceholder")}
        className="h-11 rounded-xl border-gray-200 bg-white ps-10 focus-visible:border-[#6254e7] focus-visible:ring-[#6254e7]/20"
      />
    </div>
  );
}
