import { AuditLogItem } from "../types/AuditLogType";

export const auditLogsList: AuditLogItem[] = [
  {
    id: "log-1",
    key: "attendanceEdited",
    staticTime: "6:42 PM",
    hasReason: true,
    diff: {
      from: "Late",
      to: "Excused",
      translateValues: true,
    },
  },
  {
    id: "log-2",
    key: "recordingStarted",
    staticTime: "5:10 PM",
  },
  {
    id: "log-3",
    key: "scheduleChanged",
    staticTime: "3:03 PM",
    diff: {
      from: "18:00–22:00",
      to: "17:30–21:30",
      translateValues: false,
    },
  },
  {
    id: "log-4",
    key: "driveReconnected",
    staticTime: "12:20 PM",
  },
  {
    id: "log-5",
    key: "promotedToMentor",
    staticTime: "9:01 AM",
    diff: {
      from: "Student",
      to: "Mentor",
      translateValues: true,
    },
  },
  {
    id: "log-6",
    key: "guestLinkExpired",
    timeKey: "times.yesterday",
  },
  {
    id: "log-7",
    key: "sessionsRevoked",
    timeKey: "times.yesterday",
    hasReason: true,
  },
];
