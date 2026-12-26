import RecordingsBoard from "../molecules/RecordingsBoard";
import RecordingsHeader from "../molecules/RecordingsHeader";

const RecordingsTemplate = ({
  orgId,
  isAdmin = false,
}: {
  orgId: string;
  isAdmin?: boolean;
}) => (
  <div className="space-y-6">
    <RecordingsHeader />
    <RecordingsBoard orgId={orgId} isAdmin={isAdmin} />
  </div>
);

export default RecordingsTemplate;
