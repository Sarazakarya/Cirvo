import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";

interface Props {
  title: string;
  children: ReactNode;
}

const SectionCard = ({ title, children }: Props) => (
  <Card className="ds-bg-card rounded-2xl border-border">
    <CardContent className="space-y-3 p-6">
      <Title as="h2" size="sm" variant="primary">
        {title}
      </Title>
      {children}
    </CardContent>
  </Card>
);

export default SectionCard;
