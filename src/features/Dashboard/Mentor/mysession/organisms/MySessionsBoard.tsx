"use client";

import useMySessionsBoard from "../hooks/useMySessionsBoard";
import SessionTabs from "../molecules/SessionTabs";
import MySessionsHeader from "../molecules/MySessionsHeader";
import SessionsList from "../molecules/SessionsList";

const MySessionsBoard = ({ mentorName }: { mentorName: string }) => {
  const { range, setRange, sessions } = useMySessionsBoard(mentorName);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <MySessionsHeader />
        <SessionTabs value={range} onChange={setRange} />
      </div>

      <SessionsList sessions={sessions} />
    </div>
  );
};

export default MySessionsBoard;
