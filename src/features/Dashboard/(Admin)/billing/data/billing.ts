import { InvoiceItem, UsageMetricItem } from "../types/BillingType";

export const usageMetrics: UsageMetricItem[] = [
  {
    key: "seats",
    used: 46,
    limit: 60,
  },
  {
    key: "spaces",
    used: 2,
    limit: 5,
  },
  {
    key: "recordingStorage",
    used: 38,
    limit: 100,
    unit: "GB",
  },
  {
    key: "guestMinutes",
    used: 1240,
    limit: 5000,
  },
];

export const invoicesList: InvoiceItem[] = [
  {
    id: "inv-2026-11",
    month: "Nov 2026",
    planTransition: "Starter → Academy",
    amount: "$0.00",
    status: "trial",
    pdfUrl: "/invoices/nov-2026.pdf",
  },
  {
    id: "inv-2026-10",
    month: "Oct 2026",
    planTransition: "Starter → Academy",
    amount: "$120.00",
    status: "paid",
    pdfUrl: "/invoices/oct-2026.pdf",
  },
  {
    id: "inv-2026-09",
    month: "Sep 2026",
    planTransition: "Starter → Academy",
    amount: "$120.00",
    status: "paid",
    pdfUrl: "/invoices/sep-2026.pdf",
  },
  {
    id: "inv-2026-08",
    month: "Aug 2026",
    planTransition: "Starter → Academy",
    amount: "$96.00",
    status: "paid",
    pdfUrl: "/invoices/aug-2026.pdf",
  },
];
