export type SessionStatus = "done" | "today" | "upcoming";
export type SessionRange = "thisWeek" | "nextWeek" | "past";
export type SessionColor = "purple" | "pink" | "orange";

export interface MentorSession {
  id: string;
  host: string; 
  title: string;
  date: string; 
  start: number;
  end: number;
  room: string;
  color: SessionColor;
  kind: "cohort" | "office"; 
  status: SessionStatus;
  range: SessionRange;
  expected: number; 
  attended: number; 
}
