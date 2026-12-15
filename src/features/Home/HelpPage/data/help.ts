import { HelpTopicItem, MostReadItem } from "../types/HelpType";

export const helpTopics: HelpTopicItem[] = [
  {
    key: "gettingStarted",
    href: "/help/getting-started",
    articlesCount: 8,
    iconBg: "ds-bg-brand-soft",
    iconColor: "ds-text-brand",
  },
  {
    key: "virtualOffice",
    href: "/help/virtual-office",
    articlesCount: 12,
    iconBg: "ds-bg-blue-soft",
    iconColor: "ds-text-info",
  },
  {
    key: "attendance",
    href: "/help/attendance-lateness",
    articlesCount: 10,
    iconBg: "ds-bg-purple-soft",
    iconColor: "text-[#6254e7]",
  },
  {
    key: "reports",
    href: "/help/reports",
    articlesCount: 6,
    iconBg: "ds-bg-warning-soft",
    iconColor: "ds-text-warning",
  },
  {
    key: "recordings",
    href: "/help/recordings-drive",
    articlesCount: 7,
    iconBg: "ds-bg-green-soft",
    iconColor: "ds-text-success",
  },
  {
    key: "billing",
    href: "/help/account-billing",
    articlesCount: 9,
    iconBg: "ds-bg-danger-soft",
    iconColor: "ds-text-danger",
  },
];

export const mostReadArticles: MostReadItem[] = [
  {
    key: "latenessCalc",
    href: "/help/articles/how-counted-lateness-calculated",
  },
  {
    key: "pendingReview",
    href: "/help/articles/pending-review-status",
  },
  {
    key: "connectDrive",
    href: "/help/articles/connecting-google-drive",
  },
  {
    key: "guestLink",
    href: "/help/articles/creating-guest-link",
  },
  {
    key: "forgotPassword",
    href: "/help/articles/student-forgot-password",
  },
];
