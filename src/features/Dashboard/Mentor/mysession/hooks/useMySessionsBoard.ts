import { useMemo, useState } from "react";

import { SESSIONS } from "../data/sessions";
import type { SessionRange } from "../types/SessionType";

const useMySessionsBoard = (mentorName: string) => {
  const [range, setRange] = useState<SessionRange>("thisWeek");

  const sessions = useMemo(() => {
    return SESSIONS.filter(
      (session) => session.host === mentorName && session.range === range,
    );
  }, [mentorName, range]);

  return {
    range,
    setRange,
    sessions,
  };
};

export default useMySessionsBoard;
