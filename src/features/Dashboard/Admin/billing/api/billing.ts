import apiClient from "@/services/ApiClient";
import { Billing, Checkout, Invoice } from "../types/BillingType";

const base = (orgId: string) => `/orgs/${orgId}/billing`;

export const getBilling = (orgId: string) =>
  apiClient.get<{ data: Billing }>(base(orgId));

export const getInvoices = (orgId: string) =>
  apiClient.get<{ data: Invoice[] }>(`${base(orgId)}/invoices`);

export const payInvoice = (orgId: string, id: string) =>
  apiClient.post<Checkout>(`${base(orgId)}/invoices/${id}/pay`, {
    return_path: "/admin/billing",
  });

export const checkout = (
  orgId: string,
  data: { plan: string; interval: "month" | "year"; seats: number },
) =>
  apiClient.post<Checkout>(`${base(orgId)}/checkout`, {
    ...data,
    return_path: "/admin/billing",
  });
