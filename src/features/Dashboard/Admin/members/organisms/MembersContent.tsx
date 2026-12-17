"use client";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import MembersSearch from "../molecules/MembersSearch";
import MembersFilters from "../molecules/MembersFilters";
import MembersTable from "../molecules/MembersTable";
import { Member } from "../types/member";
import Text from "@/shared/components/atoms/Text";

interface Props {
  members: Member[];
  onResend: (id: string) => void;
}

export default function MembersContent({ members, onResend }: Props) {
  const t = useTranslations("dashboard.members");

  const [search, setSearch] = useState("");
  const [team, setTeam] = useState("all");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.phone.includes(search);

      const matchesTeam = team === "all" || member.team === team;
      const matchesRole = role === "all" || member.role === role;
      const matchesStatus = status === "all" || member.status === status;

      return matchesSearch && matchesTeam && matchesRole && matchesStatus;
    });
  }, [members, search, team, role, status]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <MembersSearch value={search} onChange={setSearch} />

        <MembersFilters
          team={team}
          role={role}
          status={status}
          onTeamChange={setTeam}
          onRoleChange={setRole}
          onStatusChange={setStatus}
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="border-b border-gray-100 px-5 py-4">
          <Text size="sm" variant="secondary">
            {t("showing", { count: filteredMembers.length })}
          </Text>
        </div>

        <MembersTable members={filteredMembers} onResend={onResend} />
      </div>
    </div>
  );
}
