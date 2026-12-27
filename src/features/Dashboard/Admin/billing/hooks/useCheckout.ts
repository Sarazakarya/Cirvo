"use client";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import * as api from "../api/checkout";
import type { CheckoutPayload } from "../types/BillingType";

export const useCheckoutAccount = () =>
  useApiQuery({
    queryKey: ["account"],
    queryFn: api.getAccount,
  });

export const useCheckoutBilling = (orgId?: string) =>
  useApiQuery({
    queryKey: ["billing", orgId],
    queryFn: () => api.getBilling(orgId!),
    options: {
      enabled: Boolean(orgId),
    },
  });

export const useCheckoutMutation = (orgId: string) => {
  const queryClient = useQueryClient();
  const { showAlert } = useAlert();

  return useApiMutation<
    CheckoutPayload,
    Awaited<ReturnType<typeof api.createCheckout>>
  >({
    mutationFn: (payload) => api.createCheckout(orgId, payload),
    options: {
      onSuccess: (response) => {
        const checkoutUrl = response.data.checkout_url;

        void queryClient.invalidateQueries({
          queryKey: ["billing", orgId],
        });

        void queryClient.invalidateQueries({
          queryKey: ["invoices", orgId],
        });

        if (checkoutUrl) {
          window.location.assign(checkoutUrl);
        }
      },
      onError: (error) => {
        showAlert(
          "error",
          (isAxiosError(error) && error.response?.data?.message) ||
            (error instanceof Error
              ? error.message
              : "Failed to create checkout"),
        );
      },
    },
  });
};
