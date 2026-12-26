import AccessLinksContent from "../organisms/AccessLinksContent";

const AccessLinksTemplate = ({ orgId }: { orgId: string }) => (
  <main>
    <div className="mx-auto w-full max-w-375">
      <AccessLinksContent orgId={orgId} />
    </div>
  </main>
);

export default AccessLinksTemplate;
