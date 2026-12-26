import RoomsSection from "../organisms/RoomsSection";

const RoomsTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <RoomsSection orgId={orgId} />
  </main>
);

export default RoomsTemplate;
