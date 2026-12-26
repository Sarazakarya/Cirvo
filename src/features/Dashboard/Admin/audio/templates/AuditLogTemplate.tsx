import AuditLogSection from "../organisms/AuditLogSection";

const AuditLogTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <AuditLogSection orgId={orgId} />
  </main>
);

export default AuditLogTemplate;
