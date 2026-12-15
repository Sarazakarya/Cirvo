import type { ReactNode } from "react";
import SectionLabel from "../atoms/SectionLabel";
interface Props {
  label: string;
  children: ReactNode; 
}

const ConversationGroup = ({ label, children }: Props) => (
  <div className="space-y-1">
    <SectionLabel>{label}</SectionLabel>
    <ul className="space-y-0.5">{children}</ul>
  </div>
);

export default ConversationGroup;
