"use client";

import FollowUpList from "../molecules/FollowUpList";

import MentorHomeSkeleton from "../molecules/MentorHomeSkeleton";
import useMentorHome from "../hooks/useMentorHome";
import NextSessionBanner from "./NextSessionBanner";
import MentorStats from "./MentorStats";
import TodaySessions from "./TodaySessions";
import MentorGreeting from "./MentorGreeting";

const MentorHomeView = ({ name, orgId }: { name: string; orgId: string }) => {
  const { today, next, todaySessionsCount, students, isPending, isError } =
    useMentorHome(orgId);

  if (isPending) {
    return <MentorHomeSkeleton />;
  }

  if (isError) {
    return <p>Something went wrong</p>;
  }

  return (
    <div className="space-y-6">
      <MentorGreeting
        name={name}
        sessions={todaySessionsCount}
        students={students}
      />

      <NextSessionBanner session={next} />
      <MentorStats orgId={orgId} />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <TodaySessions sessions={today} />
        <FollowUpList orgId={orgId} />
      </div>
    </div>
  );
};

export default MentorHomeView;
