import { CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import FilterSelect from "./FilterSelect";
import { ROLES, STATUS_ORDER } from "../data/attendance";
import { Filters } from "../types/attendancetype";

interface Props {
  filters: Filters;
  onChange: (key: keyof Filters, value: string) => void;
  teams: { id: string; name: string }[];
}

const AttendanceFilters = ({ filters, onChange, teams }: Props) => {
  const t = useTranslations("dashboard.attendance");

  const teamOptions = [
    { value: "all", label: t("filters.allTeams") },
    ...teams.map((team) => ({
      value: team.id,
      label: team.name,
    })),
  ];

  const roleOptions = [
    { value: "all", label: t("filters.allRoles") },
    ...ROLES.map((role) => ({
      value: role,
      label: t(`roles.${role}`),
    })),
  ];

  const statusOptions = [
    { value: "all", label: t("filters.allStatuses") },
    ...STATUS_ORDER.map((status) => ({
      value: status,
      label: t(`statuses.${status}`),
    })),
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative w-full sm:w-44">
        <CalendarDays className="ds-text-secondary pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2" />

        <Input
          type="date"
          value={filters.date}
          onChange={(e) => onChange("date", e.target.value)}
          aria-label={t("filters.date")}
          className="h-9 ps-9"
        />
      </div>

      <FilterSelect
        value={filters.team}
        onChange={(value) => onChange("team", value)}
        options={teamOptions}
        ariaLabel={t("filters.team")}
      />

      <FilterSelect
        value={filters.role}
        onChange={(value) => onChange("role", value)}
        options={roleOptions}
        ariaLabel={t("filters.role")}
      />

      <FilterSelect
        value={filters.status}
        onChange={(value) => onChange("status", value)}
        options={statusOptions}
        ariaLabel={t("filters.status")}
      />
    </div>
  );
};

export default AttendanceFilters;
