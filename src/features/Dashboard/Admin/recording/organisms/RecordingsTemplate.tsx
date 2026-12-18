import RecordingsBoard from "../molecules/RecordingsBoard";
import RecordingsHeader from "../molecules/RecordingsHeader";

const RecordingsTemplate = () => (
  <div className="mx-auto max-w-6xl space-y-6">
    <RecordingsHeader />
    <RecordingsBoard />
  </div>
);

export default RecordingsTemplate;
