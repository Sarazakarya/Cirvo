"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import Text from "@/shared/components/atoms/Text";
import MemberAvatar from "../atoms/MemberAvatar";
import type { ReportMember } from "../types/report";

interface Props {
  members: ReportMember[];
  onOpenEmailRecipients?: () => void;
}

const COLUMNS = [
  "member",
  "role",
  "sessions",
  "punctuality",
  "late",
  "connected",
  "disconnects",
] as const;

const ALL_VALUE = "__all__";
const KNOWN_ROLES = new Set(["mentor", "student", "admin"]);

const normalizeFilterValue = (value?: string) =>
  value?.trim().toLowerCase() ?? "";

const ReportMembersTable = ({ members, onOpenEmailRecipients }: Props) => {
  const t = useTranslations("dashboard.reports");

  const [selectedTeam, setSelectedTeam] = useState<string>(ALL_VALUE);
  const [selectedWorkspace, setSelectedWorkspace] = useState<string>(ALL_VALUE);
  const [selectedRole, setSelectedRole] = useState<string>(ALL_VALUE);

  const formatRole = (role: string) => {
    const normalized = role.trim().toLowerCase();
    return KNOWN_ROLES.has(normalized) ? t(`roles.${normalized}`) : role;
  };

  const teams = useMemo(
    () =>
      Array.from(
        new Set(
          members
            .map((m) => m.team?.trim())
            .filter((team): team is string => Boolean(team)),
        ),
      ),
    [members],
  );

  const workspaces = useMemo(
    () =>
      Array.from(
        new Set(
          members
            .map((m) => m.workspace?.trim())
            .filter((ws): ws is string => Boolean(ws)),
        ),
      ),
    [members],
  );

  const roles = useMemo(
    () =>
      Array.from(
        new Set(
          members
            .map((m) => m.role?.trim())
            .filter((role): role is string => Boolean(role)),
        ),
      ),
    [members],
  );

  const filteredMembers = useMemo(
    () =>
      members.filter((member) => {
        if (
          selectedTeam !== ALL_VALUE &&
          normalizeFilterValue(member.team) !==
            normalizeFilterValue(selectedTeam)
        ) {
          return false;
        }
        if (
          selectedWorkspace !== ALL_VALUE &&
          normalizeFilterValue(member.workspace) !==
            normalizeFilterValue(selectedWorkspace)
        ) {
          return false;
        }
        if (
          selectedRole !== ALL_VALUE &&
          normalizeFilterValue(member.role) !==
            normalizeFilterValue(selectedRole)
        ) {
          return false;
        }
        return true;
      }),
    [members, selectedTeam, selectedWorkspace, selectedRole],
  );

  const hasActiveFilters =
    selectedTeam !== ALL_VALUE ||
    selectedWorkspace !== ALL_VALUE ||
    selectedRole !== ALL_VALUE;

  const resetFilters = () => {
    setSelectedTeam(ALL_VALUE);
    setSelectedWorkspace(ALL_VALUE);
    setSelectedRole(ALL_VALUE);
  };

  return (
    <Panel className="overflow-hidden p-0">
      <div className="flex flex-col gap-3 border-b border-border px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <Text size="sm" variant="primary" className="font-semibold">
          {t("members.title")}
        </Text>

        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={selectedTeam}
            onValueChange={(value) => setSelectedTeam(value ?? ALL_VALUE)}
          >
            <SelectTrigger className="h-8 w-36 text-xs">
              <SelectValue placeholder={t("filters.allTeams")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_VALUE}>{t("filters.allTeams")}</SelectItem>
              {teams.map((team) => (
                <SelectItem key={team} value={team}>
                  {team}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedWorkspace}
            onValueChange={(value) => setSelectedWorkspace(value ?? ALL_VALUE)}
          >
            <SelectTrigger className="h-8 w-40 text-xs">
              <SelectValue placeholder={t("filters.allWorkspaces")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_VALUE}>
                {t("filters.allWorkspaces")}
              </SelectItem>
              {workspaces.map((ws) => (
                <SelectItem key={ws} value={ws}>
                  {ws}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={selectedRole}
            onValueChange={(value) => setSelectedRole(value ?? ALL_VALUE)}
          >
            <SelectTrigger className="h-8 w-32 text-xs">
              <SelectValue placeholder={t("filters.allRoles")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_VALUE}>{t("filters.allRoles")}</SelectItem>
              {roles.map((role) => (
                <SelectItem key={role} value={role}>
                  {formatRole(role)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {onOpenEmailRecipients ? (
            <button
              type="button"
              onClick={onOpenEmailRecipients}
              className="h-8 rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground"
            >
              {t("email.recipients")}
            </button>
          ) : null}
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="ds-bg-card">
            <TableRow>
              {COLUMNS.map((column) => (
                <TableHead key={column} className="whitespace-nowrap">
                  {t(`members.columns.${column}`)}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredMembers.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={COLUMNS.length}
                  className="py-8 text-center"
                >
                  <div className="flex flex-col items-center gap-2">
                    <Text size="xs" variant="secondary">
                      {hasActiveFilters
                        ? t("members.emptyFiltered")
                        : t("members.empty")}
                    </Text>
                    {hasActiveFilters ? (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="text-xs font-medium text-brand underline"
                      >
                        {t("filters.reset")}
                      </button>
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredMembers.map((member, index) => {
                const hasPunctuality =
                  typeof member.punctuality === "number" &&
                  Number.isFinite(member.punctuality);
                const punctuality = hasPunctuality
                  ? Math.min(100, Math.max(0, member.punctuality as number))
                  : null;

                const lateValue =
                  member.avgLateness?.trim() || String(member.late ?? 0);
                const connectedValue =
                  member.connectedScheduled?.trim() ||
                  member.connected?.trim() ||
                  "0h";
                const disconnectsValue =
                  member.leftEarly ?? member.disconnected ?? 0;

                return (
                  <TableRow key={`${member.id}-${index}`}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <MemberAvatar
                          initials={member.initials}
                          color={member.color}
                        />
                        <Text
                          size="xs"
                          variant="primary"
                          className="font-medium"
                        >
                          {member.name}
                        </Text>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Text size="xs" variant="secondary">
                        {formatRole(member.role)}
                      </Text>
                    </TableCell>

                    <TableCell>
                      <Text size="xs" variant="secondary">
                        {member.sessions}
                      </Text>
                    </TableCell>

                    <TableCell>
                      {punctuality === null ? (
                        <Text size="xs" variant="secondary">
                          —
                        </Text>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="h-1.5 w-14 overflow-hidden rounded-full ds-bg-muted">
                            <span
                              className="block h-full rounded-full bg-brand"
                              style={{ width: `${punctuality}%` }}
                            />
                          </span>
                          <Text size="xs" variant="secondary">
                            {punctuality}%
                          </Text>
                        </div>
                      )}
                    </TableCell>

                    <TableCell>
                      <Text size="xs" variant="secondary">
                        {lateValue}
                      </Text>
                    </TableCell>

                    <TableCell>
                      <Text size="xs" variant="secondary">
                        {connectedValue}
                      </Text>
                    </TableCell>

                    <TableCell>
                      <Text size="xs" variant="secondary">
                        {disconnectsValue}
                      </Text>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </Panel>
  );
};

export default ReportMembersTable;
