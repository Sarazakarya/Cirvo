"use client";

import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ENV } from "@/config/env";
import { cn } from "@/lib/utils/utils";
import { statusStyleMap } from "../data/utils";
import { Invoice } from "../types/BillingType";
import { EmptyState } from "@/core/ui-states";

interface Props {
  orgId: string;
  invoices: Invoice[];
}

const COLUMNS = ["month", "plan", "amount", "status"];

const InvoicesTable = ({ orgId, invoices }: Props) => {
  const t = useTranslations("dashboard.billing.invoices");
  const locale = useLocale();

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/60">
            {COLUMNS.map((column) => (
              <TableHead key={column} className="text-xs">
                {t(`columns.${column}`)}
              </TableHead>
            ))}
            <TableHead />
          </TableRow>
        </TableHeader>

        <TableBody>
          {invoices.length > 0 ? (
            invoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="py-3.5 text-xs font-medium">
                  {new Date(invoice.created_at).toLocaleDateString(locale, {
                    month: "long",
                    year: "numeric",
                  })}
                </TableCell>

                <TableCell className="text-xs">
                  {invoice.from_plan && invoice.from_plan !== invoice.plan
                    ? `${invoice.from_plan} → ${invoice.plan}`
                    : invoice.plan}
                </TableCell>

                <TableCell dir="ltr" className="text-xs font-medium">
                  {invoice.amount} {invoice.currency}
                </TableCell>

                <TableCell>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                      statusStyleMap[
                        invoice.status as keyof typeof statusStyleMap
                      ],
                    )}
                  >
                    {t.has(`status.${invoice.status}`)
                      ? t(`status.${invoice.status}`)
                      : invoice.status}
                  </span>
                </TableCell>

                <TableCell className="text-end">
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={`${ENV.API_URL}/orgs/${orgId}/billing/invoices/${invoice.id}/pdf`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("downloadPdf")}
                    </a>
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="p-0">
                <EmptyState
                  title={t("empty.title")}
                  message={t("empty.message")}
                  className="min-h-64"
                />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default InvoicesTable;
