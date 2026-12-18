export const TEAM_KEYS = ["all", "frontend", "backend", "uiux"] as const;

export const KPI = {
  expected: 14,
  presentNow: 11,
  onTime: 6,
  onTimeChange: 6, // %
  late: 4,
  lateChange: 1,
  absent: 1,
  pending: 1,
};

export const PUNCTUALITY_DAYS = [
  [11, 2, 1],
  [12, 1, 1],
  [12, 2, 0],
  [11, 2, 1],
  [12, 1, 1],
  [13, 1, 0],
  [12, 1, 1],
  [11, 2, 1],
  [12, 2, 0],
  [12, 1, 1],
  [13, 0, 1],
  [12, 1, 1],
  [11, 2, 1],
  [12, 2, 0],
];

export type DateRange = "today" | "yesterday";

export const ATTENDANCE_BY_DATE: Record<
  DateRange,
  {
    late: {
      person: string;
      phone: string;
      tone: "orange" | "purple" | "blue";
    }[];
    absent: {
      person: string;
      phone: string;
      tone: "orange" | "purple" | "blue";
    }[];
  }
> = {
  today: {
    late: [{ person: "karim", phone: "+1 202 555 0104", tone: "orange" }],
    absent: [{ person: "salma", phone: "+1 202 555 0105", tone: "purple" }],
  },
  yesterday: {
    late: [{ person: "laila", phone: "+1 202 555 0111", tone: "blue" }],
    absent: [],
  },
};

export const REVIEW_ITEMS = [
  { person: "laila", chip: "pending", color: "bg-[#a0522d]" },
  { person: "dina", chip: "partial", color: "bg-[#7c6cf0]" },
  { person: "karim", chip: "late", color: "bg-[#b91c1c]" },
  { person: "salma", chip: "absent", color: "bg-[#047857]" },
] as const;

export const LIVE_USERS = [
  {
    person: "omar",
    place: "studioA",
    state: "conversation",
    color: "bg-[#7c6cf0]",
  },
  {
    person: "sara",
    place: "mentorDesks",
    state: "available",
    color: "bg-[#2f7bff]",
  },
  {
    person: "youssef",
    place: "lounge",
    state: "available",
    color: "bg-[#0891b2]",
  },
  {
    person: "nour",
    place: "lobby",
    state: "conversation",
    color: "bg-[#047857]",
  },
  {
    person: "hany",
    place: "studioA",
    state: "available",
    color: "bg-[#0e7490]",
  },
  {
    person: "farida",
    place: "mentorDesks",
    state: "available",
    color: "bg-[#a0522d]",
  },
] as const;

export const TEAM_SCORES = [
  { key: "frontend", value: 94, color: "bg-[#7c6cf0]" },
  { key: "backend", value: 87, color: "bg-[#2f7bff]" },
  { key: "uiux", value: 91, color: "bg-[#06b6d4]" },
] as const;
