export type SessionStatus = "done" | "today" | "upcoming";
export type SessionRange = "thisWeek" | "nextWeek" | "past";
export type SessionColor = "purple" | "pink" | "orange";

export interface MentorSession {
  id: string;
  host: string; // the mentor who hosts it
  title: string;
  date: string; // ISO, ex: "2026-11-28"
  start: number; // hour, 9 = 9:00 AM
  end: number;
  room: string;
  color: SessionColor;
  kind: "cohort" | "office"; // cohort = students must attend, office = drop-in
  status: SessionStatus;
  range: SessionRange;
  expected: number; // students expected
  attended: number; // students who came (only for done sessions)
}
