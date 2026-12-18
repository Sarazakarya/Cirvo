import { Search } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";
import { CohortFilter } from "../types/StudentType";
import { cohorts } from "../data/utils";

interface Props {
  selectedCohort: CohortFilter;
  searchQuery: string;
  onCohortChange: (cohort: CohortFilter) => void;
  onSearchChange: (value: string) => void;
}

const StudentsFilters = ({
  selectedCohort,
  searchQuery,
  onCohortChange,
  onSearchChange,
}: Props) => {
  const t = useTranslations("dashboard.students");

  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="ds-bg-muted inline-flex w-fit rounded-xl border border-border p-1">
        {cohorts.map((cohort) => {
          const active = selectedCohort === cohort;

          return (
            <button
              key={cohort}
              type="button"
              onClick={() => onCohortChange(cohort)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition",
                active
                  ? "ds-bg-card ds-text-primary shadow-2xs"
                  : "ds-text-secondary hover:ds-text-primary",
              )}
            >
              {t(`cohorts.${cohort}`)}
            </button>
          );
        })}
      </div>

      <div className="relative w-full sm:w-56">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground rtl:right-3 rtl:left-auto" />

        <Input
          type="search"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t("searchPlaceholder")}
          className="ds-bg-card h-9 rounded-xl border-border pl-8 text-xs focus-visible:border-primary focus-visible:ring-primary/20 rtl:pr-8 rtl:pl-3"
        />
      </div>
    </div>
  );
};

export default StudentsFilters;
