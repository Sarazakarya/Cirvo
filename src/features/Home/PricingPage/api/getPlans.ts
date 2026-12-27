import apiClient from "@/services/ApiClient";
import { PlansResponse } from "../types/pricingType";

export function getPlans(locale: string) {
  return apiClient.get<PlansResponse>("/plans", { locale });
}
