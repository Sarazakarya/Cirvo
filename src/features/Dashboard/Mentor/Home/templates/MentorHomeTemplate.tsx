import MentorHomeView from "../organisms/MentorHomeView";

const MentorHomeTemplate = (props: { name: string; orgId: string }) => (
  <div>
    <MentorHomeView {...props} />
  </div>
);

export default MentorHomeTemplate;
