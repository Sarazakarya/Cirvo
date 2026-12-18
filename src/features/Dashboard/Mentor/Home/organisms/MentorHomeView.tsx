import FollowUpList from "../molecules/FollowUpList";
import MentorGreeting from "./MentorGreeting";
import MentorStats from "./MentorStats";
import NextSessionBanner from "./NextSessionBanner";
import TodaySessions from "./TodaySessions";

const MentorHomeView = ({ name }: { name: string }) => (
  <div className="space-y-6">
    <MentorGreeting name={name} />
    <NextSessionBanner />
    <MentorStats />

    <div className="grid items-start gap-6 lg:grid-cols-2">
      <TodaySessions />
      <FollowUpList />
    </div>
  </div>
);

export default MentorHomeView;
