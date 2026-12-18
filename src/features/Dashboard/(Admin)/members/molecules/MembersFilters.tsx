"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "next-intl";
import { TEAMS } from "../data/members";
import { MemberRole, MemberStatus } from "../types/member";

interface Props {
  team: string;
  role: string;
  status: string;
  onTeamChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export default function MembersFilters({
  team,
  role,
  status,
  onTeamChange,
  onRoleChange,
  onStatusChange,
}: Props) {
  const t = useTranslations("dashboard.members");

  return (
    <div className="flex flex-wrap gap-3">
      <Select
        value={team}
        onValueChange={(value) => onTeamChange(value ?? "all")}
      >
        <SelectTrigger className="h-11 w-full rounded-xl bg-white md:w-44">
          <SelectValue placeholder={t("filters.team")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filters.allTeams")}</SelectItem>
          {TEAMS.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={role}
        onValueChange={(value) => onRoleChange(value ?? "all")}
      >
        <SelectTrigger className="h-11 w-full rounded-xl bg-white md:w-40">
          <SelectValue placeholder={t("filters.role")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filters.allRoles")}</SelectItem>
          {(["mentor", "student"] as MemberRole[]).map((item) => (
            <SelectItem key={item} value={item}>
              {t(`roles.${item}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={status}
        onValueChange={(value) => onStatusChange(value ?? "all")}
      >
        <SelectTrigger className="h-11 w-full rounded-xl bg-white md:w-44">
          <SelectValue placeholder={t("filters.status")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filters.allStatuses")}</SelectItem>
          {(["active", "pending", "inactive"] as MemberStatus[]).map((item) => (
            <SelectItem key={item} value={item}>
              {t(`status.${item}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
