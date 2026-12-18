"use client";

import { useTranslations } from "next-intl";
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
import { REPORT_MEMBERS } from "../data/reports";

const COLUMNS = [
  "member",
  "role",
  "sessions",
  "punctuality",
  "late",
  "connected",
  "disconnects",
] as const;

const ReportMembersTable = () => {
  const t = useTranslations("dashboard.reports");

  return (
    <Panel className="overflow-hidden p-0">
      <div className="border-b border-border px-5 py-4">
        <Text size="sm" variant="primary" className="font-semibold">
          {t("members.title")}
        </Text>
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
            {REPORT_MEMBERS.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <MemberAvatar
                      initials={member.initials}
                      color={member.color}
                    />
                    <Text size="xs" variant="primary" className="font-medium">
                      {member.name}
                    </Text>
                  </div>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="secondary">
                    {t(`roles.${member.role}`)}
                  </Text>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="secondary">
                    {member.sessions}
                  </Text>
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-14 overflow-hidden rounded-full ds-bg-muted">
                      <span
                        className="block h-full rounded-full bg-brand"
                        style={{ width: `${member.punctuality}%` }}
                      />
                    </span>
                    <Text size="xs" variant="secondary">
                      {member.punctuality}%
                    </Text>
                  </div>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="secondary">
                    {member.late}
                  </Text>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="secondary">
                    {member.connected}
                  </Text>
                </TableCell>

                <TableCell>
                  <Text size="xs" variant="secondary">
                    {member.disconnected}
                  </Text>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Panel>
  );
};

export default ReportMembersTable;
