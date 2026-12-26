import PreferencesSection from "../organisms/PreferencesSection";

const PreferencesTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <PreferencesSection orgId={orgId} />
  </main>
);

export default PreferencesTemplate;
