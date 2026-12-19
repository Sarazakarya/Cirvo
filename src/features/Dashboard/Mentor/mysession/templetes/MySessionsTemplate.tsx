import MySessionsBoard from "../organisms/MySessionsBoard";

const MySessionsTemplate = ({ mentorName }: { mentorName: string }) => (
  <div>
    <MySessionsBoard mentorName={mentorName} />
  </div>
);

export default MySessionsTemplate;
