import { StudentRecordingItem } from "../types/StudentHomeType";

export const studentHomeKpis = {
  attendanceRate: 92,
  timesLate: 2,
  connectedHours: 71,
  sessionsLeft: 3,
};

export const studentNewRecordings: StudentRecordingItem[] = [
  {
    id: "rec-1",
    titleKey: "nov29",
    duration: "4h",
    href: "/student/recordings",
  },
  {
    id: "rec-2",
    titleKey: "nov28",
    duration: "3h 50m",
    href: "/student/recordings",
  },
];
