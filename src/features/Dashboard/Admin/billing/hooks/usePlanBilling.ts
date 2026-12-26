"use client";
import { useRouter } from "next/navigation";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import * as api from "../api/billing";

const usePlanBilling = (orgId: string) => {
  const router = useRouter();
  const { showAlert } = useAlert();

  const billing = useApiQuery({
    queryKey: ["billing", orgId],
    queryFn: () => api.getBilling(orgId),
    options: { enabled: !!orgId },
  });

  const invoices = useApiQuery({
    queryKey: ["invoices", orgId],
    queryFn: () => api.getInvoices(orgId),
    options: { enabled: !!orgId },
  });

  const pay = useApiMutation<void, Awaited<ReturnType<typeof api.payInvoice>>>({
    mutationFn: async () => {
      const open = invoices.data?.data.find((invoice) => invoice.payable);

      if (open) {
        return api.payInvoice(orgId, open.id);
      }

      const subscription = billing.data!.data.subscription;

      if (
        subscription.status === "trialing" &&
        ["academy", "institution"].includes(subscription.plan)
      ) {
        return api.checkout(orgId, {
          plan: subscription.plan,
          interval: subscription.interval ?? "month",
          seats: subscription.seats,
        });
      }

      return null as never;
    },
    options: {
      onSuccess: (res) => {
        if (res?.data.checkout_url) {
          window.location.assign(res.data.checkout_url);
        } else {
          router.push("/pricing");
        }
      },
      onError: () => showAlert("error", "Failed to open payment page"),
    },
  });

  const handleAddPaymentMethod = () => {
    if (!billing.data?.data.payments_enabled) {
      showAlert("error", "Payments are currently disabled");
      return;
    }

    pay.mutate();
  };

  return {
    billing: billing.data?.data,
    invoices: invoices.data?.data ?? [],
    isPending: billing.isPending || invoices.isPending,
    isError: billing.isError || invoices.isError,
    refetch: () => {
      billing.refetch();
      invoices.refetch();
    },
    handleAddPaymentMethod,
    isPaying: pay.isPending,
  };
};

export default usePlanBilling;
