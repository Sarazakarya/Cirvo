"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { cn } from "@/lib/utils/utils";

import { invoicesList } from "../data/billing";
import { InvoiceStatus } from "../types/BillingType";
import { statusStyleMap } from "../data/utils";

const InvoicesTable = () => {
  const t = useTranslations("dashboard.billing.invoices");

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/60 hover:bg-muted/60">
            <TableHead className="rounded-s-lg text-xs">
              {t("columns.month")}
            </TableHead>

            <TableHead className="text-xs">{t("columns.plan")}</TableHead>

            <TableHead className="text-xs">{t("columns.amount")}</TableHead>

            <TableHead className="text-xs">{t("columns.status")}</TableHead>

            <TableHead className="rounded-e-lg text-end text-xs">
              <span className="sr-only">{t("columns.action")}</span>
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {invoicesList.map((invoice) => (
            <TableRow key={invoice.id}>
              <TableCell className="py-3.5 text-xs font-medium">
                {invoice.month}
              </TableCell>

              <TableCell dir="ltr" className="text-xs rtl:text-right">
                {invoice.planTransition}
              </TableCell>

              <TableCell
                dir="ltr"
                className="text-xs font-medium rtl:text-right"
              >
                {invoice.amount}
              </TableCell>

              <TableCell>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                    statusStyleMap[invoice.status],
                  )}
                >
                  <span className="size-1.5 rounded-full bg-current" />
                  {t(`status.${invoice.status}`)}
                </span>
              </TableCell>

              <TableCell className="text-end">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-lg px-3 text-xs font-medium"
                >
                  <a href={invoice.pdfUrl} download>
                    {t("downloadPdf")}
                  </a>
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default InvoicesTable;
