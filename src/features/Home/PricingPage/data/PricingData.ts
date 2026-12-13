export const comparisonGroups = [
  {
    key: "workspace",
    rows: [
      "members",
      "workspaces",
      "rooms",
      "virtualOffice",
      "attendance",
      "auditLog",
    ],
  },
  {
    key: "reporting",
    rows: ["attendanceReports", "csvExport", "driveRecordings"],
  },
  {
    key: "access",
    rows: ["guestLinks", "retention", "analytics", "support"],
  },
] as const;

export const plans = ["starter", "academy", "institution"] as const;
