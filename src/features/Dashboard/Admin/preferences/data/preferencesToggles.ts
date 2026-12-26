export const attendanceToggles = [
  { key: "trackIdleSeparately", hasDesc: true },
  { key: "allowBreaks", hasDesc: true },
  { key: "latenessAlerts", hasDesc: true },
] as const;

export const securityToggles = [
  { key: "recordingConsentNotice", hasDesc: true },
  { key: "twoStepVerification", hasDesc: true },
] as const;

export type BooleanPreferenceKey =
  | (typeof attendanceToggles)[number]["key"]
  | (typeof securityToggles)[number]["key"];
