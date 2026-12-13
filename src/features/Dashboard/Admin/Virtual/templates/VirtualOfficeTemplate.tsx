import OfficeStage from "../organisms/OfficeStage";
import VirtualOfficeHeader from "../organisms/VirtualOfficeHeader";


interface Props {
  workspace: string;
  canInvite: boolean;
}

const VirtualOfficeTemplate = ({ workspace, canInvite }: Props) => (
  <div className="mx-auto max-w-6xl space-y-6">
    <VirtualOfficeHeader workspace={workspace} canInvite={canInvite} />
    <OfficeStage />
  </div>
);

export default VirtualOfficeTemplate;
