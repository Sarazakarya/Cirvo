export type AuditLogKey =
  | "attendanceEdited"
  | "recordingStarted"
  | "scheduleChanged"
  | "driveReconnected"
  | "promotedToMentor"
  | "guestLinkExpired"
  | "sessionsRevoked";

export interface AuditLogDiff {
  from: string;
  to: string;
  translateValues?: boolean;
}

export interface AuditLogItem {
  id: string;
  key: AuditLogKey;
  timeKey?: string;
  staticTime?: string;
  hasReason?: boolean;
  diff?: AuditLogDiff;
}
