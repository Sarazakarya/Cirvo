export const ATTENDANCE_EVENTS = [
  { key: "joined", tone: "info" },
  { key: "heartbeat", tone: "info" },
  { key: "disconnected", tone: "danger" },
  { key: "reconnected", tone: "info" },
] as const;

export const REPORT_BARS = [22, 34, 40, 24, 50, 58, 68, 86];

export const SCHEDULE_BARS = [
  { height: 56, color: "bg-[#7c6cf0]" },
  { height: 56, color: "bg-[#7c6cf0]" },
  { height: 22, color: "bg-[#3b82f6]" },
  { height: 52, color: "bg-[#1e3a8a]" },
  { height: 52, color: "bg-[#1e3a8a]" },
  { height: 14, color: "bg-[#0e8f9a]" },
  { height: 0, color: "" },
];

export const ACCESS_KEYS = ["private", "guest", "passwordless"] as const;

export const DETAIL_KEYS = [
  "reconnects",
  "window",
  "corrections",
  "measured",
] as const;
