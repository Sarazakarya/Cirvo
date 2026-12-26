"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import Title from "@/shared/components/atoms/Title";

import InvoicesTable from "./InvoicesTable";
import { Invoice } from "../types/BillingType";

interface Props {
  orgId: string;
  invoices: Invoice[];
}

const InvoicesTableCard = ({ orgId, invoices }: Props) => {
  const t = useTranslations("dashboard.billing.invoices");

  return (
    <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
      <CardContent className="p-6">
        <Title as="h2" size="sm" variant="primary">
          {t("title")}
        </Title>
        <div className="mt-4">
          <InvoicesTable orgId={orgId} invoices={invoices} />
        </div>
      </CardContent>
    </Card>
  );
};

export default InvoicesTableCard;
