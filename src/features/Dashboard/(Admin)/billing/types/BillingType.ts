export type UsageMetricKey =
  | "seats"
  | "spaces"
  | "recordingStorage"
  | "guestMinutes";

export interface UsageMetricItem {
  key: UsageMetricKey;
  used: number;
  limit: number;
  unit?: string;
}

export type InvoiceStatus = "trial" | "paid";

export interface InvoiceItem {
  id: string;
  month: string;
  planTransition: string;
  amount: string;
  status: InvoiceStatus;
  pdfUrl: string;
}
