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

export type Billing = {
  subscription: {
    plan: string;
    plan_name: string;
    status: string;
    interval: "month" | "year" | null;
    seats: number;
    current_period_end: string | null;
    trial_ends_at: string | null;
  };
  usage: Record<string, { used: number; limit: number | null }>;
  payments_enabled: boolean;
};

export type Invoice = {
  id: string;
  plan: string;
  from_plan: string | null;
  status: string;
  amount: number;
  currency: string;
  payable: boolean;
  created_at: string;
};

export type Checkout = { data: { checkout_url: string | null } };
