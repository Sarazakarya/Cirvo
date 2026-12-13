export type HelpTopicKey =
  | "gettingStarted"
  | "virtualOffice"
  | "attendance"
  | "reports"
  | "recordings"
  | "billing";

export type MostReadKey =
  | "latenessCalc"
  | "pendingReview"
  | "connectDrive"
  | "guestLink"
  | "forgotPassword";

export interface HelpTopicItem {
  key: HelpTopicKey;
  href: string;
  articlesCount: number;
  iconBg: string;
  iconColor: string;
}

export interface MostReadItem {
  key: MostReadKey;
  href: string;
}
