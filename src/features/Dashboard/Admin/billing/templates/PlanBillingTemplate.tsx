import PlanBillingSection from "../organisms/PlanBillingSection";

const PlanBillingTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <PlanBillingSection orgId={orgId} />
  </main>
);

export default PlanBillingTemplate;
