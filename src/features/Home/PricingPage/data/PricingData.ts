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


export const rows = [
  "seats",
  "workspaces",
  "rooms",
  "storage_gb",
  "guest_minutes",
] as const;
