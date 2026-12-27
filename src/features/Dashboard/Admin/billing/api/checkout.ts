import apiClient from "@/services/ApiClient";
import type {
  AccountResponse,
  BillingResponse,
  CheckoutPayload,
  CheckoutResponse,
} from "../types/BillingType";

export const getAccount = () => apiClient.get<AccountResponse>("/me");

export const getBilling = (orgId: string) =>
  apiClient.get<BillingResponse>(`/orgs/${orgId}/billing`);

export const createCheckout = (orgId: string, payload: CheckoutPayload) =>
  apiClient.post<CheckoutResponse>(`/orgs/${orgId}/billing/checkout`, payload);
