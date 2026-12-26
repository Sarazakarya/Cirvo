import { Search } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";

interface Props {
  teams: string[];
  selectedCohort: string;
  searchQuery: string;
  onCohortChange: (cohort: string) => void;
  onSearchChange: (value: string) => void;
}

const StudentsFilters = ({
  teams,
  selectedCohort,
  searchQuery,
  onCohortChange,
  onSearchChange,
}: Props) => {
  const t = useTranslations("dashboard.students");

  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="ds-bg-muted inline-flex w-fit flex-wrap rounded-xl border border-border p-1">
        {["all", ...teams].map((team) => (
          <button
            key={team}
            type="button"
            onClick={() => onCohortChange(team)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium",
              selectedCohort === team
                ? "ds-bg-card ds-text-primary"
                : "ds-text-secondary",
            )}
          >
            {team === "all" ? t("cohorts.all") : team}
          </button>
        ))}
      </div>

      <div className="relative w-full sm:w-56">
        <Search className="pointer-events-none absolute inset-s-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="ds-bg-card h-9 rounded-xl ps-8 text-xs"
        />
      </div>
    </div>
  );
};

export default StudentsFilters;
