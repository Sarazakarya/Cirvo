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
    cancel_at_period_end: boolean; // جديد
    card: { brand: string; last4: string } | null; // جديد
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

export type PlanKey = "academy" | "institution";
export type BillingInterval = "month" | "year";

export interface CheckoutPayload {
  plan: PlanKey;
  interval: BillingInterval;
  seats: number;
}

export interface AccountResponse {
  data: {
    memberships: {
      organization: {
        id: string;
      };
    }[];
  };
}

export interface BillingPlan {
  key: PlanKey;
  name: string;
  price_per_seat: {
    month: number;
    year: number;
  };
  limits: {
    seats: number;
    workspaces: number;
    rooms: number;
    storage_gb: number;
    guest_minutes: number;
  };
  features: string[];
}

export interface BillingResponse {
  data: {
    subscription: {
      plan: PlanKey;
      seats: number;
      interval: BillingInterval;
    };
    usage: {
      seats: {
        used: number;
        limit: number;
      };
    };
    plans: BillingPlan[];
    currency: string;
    yearly_months: number;
    payments_enabled: boolean;
  };
}

export interface CheckoutResponse {
  data: {
    checkout_url: string;
    invoice: {
      id: string;
      amount: number;
      credit: number;
      subtotal: number;
      currency: string;
    };
  };
}
