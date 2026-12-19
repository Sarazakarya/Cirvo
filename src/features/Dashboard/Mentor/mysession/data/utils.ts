import { SessionStatus } from "../types/SessionType";

export const COLORS: Record<SessionStatus, string> = {
  done: "bg-green-500/10 text-green-600",
  today: "bg-blue-500/10 text-blue-600",
  upcoming: "bg-sky-500/10 text-sky-600",
};
