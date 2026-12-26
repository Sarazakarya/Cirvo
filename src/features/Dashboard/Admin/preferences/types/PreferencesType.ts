export interface PreferencesValues {
  timezone: string;
  gracePeriod: number;
  heartbeatSec: number;
  minimumAttendance: number;
  trackIdleSeparately: boolean;
  allowBreaks: boolean;
  latenessAlerts: boolean;
  darkMode: boolean;
  arabicInterface: boolean;
  recordingConsentNotice: boolean;
  dailyEmailSummary: boolean;
  twoStepVerification: boolean;
}

export type Organization = {
  timezone: string;
  min_attendance_percent: number;
  rules: {
    idle_tracking: boolean;
    breaks_allowed: boolean;
    mentor_lateness_alerts: boolean;
    recording_consent_notice: boolean;
    two_factor_required: boolean;
  };
};