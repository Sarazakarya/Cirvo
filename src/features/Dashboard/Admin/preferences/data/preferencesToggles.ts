import { PreferencesFormValues } from "../schemas/preferencesSchema";

export type BooleanPreferenceKey = keyof Pick<
  PreferencesFormValues,
  | "trackIdleSeparately"
  | "allowBreaks"
  | "latenessAlerts"
  | "darkMode"
  | "arabicInterface"
  | "recordingConsentNotice"
  | "dailyEmailSummary"
  | "twoStepVerification"
>;

interface ToggleItem {
  key: BooleanPreferenceKey;
  hasDesc?: boolean;
}

export const attendanceToggles: ToggleItem[] = [
  { key: "trackIdleSeparately", hasDesc: true },
  { key: "allowBreaks", hasDesc: true },
  { key: "latenessAlerts" },
];

export const securityToggles: ToggleItem[] = [
  { key: "darkMode" },
  { key: "arabicInterface" },
  { key: "recordingConsentNotice", hasDesc: true },
  { key: "dailyEmailSummary", hasDesc: true },
  { key: "twoStepVerification", hasDesc: true },
];
