import { Search } from "lucide-react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";
import KbdHint from "../atoms/KbdHint";

const SearchBox = ({ className }: { className?: string }) => {
  const t = useTranslations("dashboard.shell");

  return (
    <div className={cn("relative", className)}>
      <Search className="ds-text-secondary pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2" />
      <Input
        type="search"
        placeholder={t("searchPlaceholder")}
        aria-label={t("searchPlaceholder")}
        className="h-9 rounded-lg ps-9 pe-14"
      />
      <span className="absolute end-2 top-1/2 -translate-y-1/2" dir="ltr">
        <KbdHint>⌘K</KbdHint>
      </span>
    </div>
  );
};

export default SearchBox;
