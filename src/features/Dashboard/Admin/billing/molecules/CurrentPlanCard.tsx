"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import apiClient from "@/services/ApiClient";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { Billing } from "../types/BillingType";
import CheckoutModal from "./CheckOutModal";

interface Props {
  orgId: string;
  subscription: Billing["subscription"];
}

const CurrentPlanCard = ({ orgId, subscription }: Props) => {
  const t = useTranslations("dashboard.billing.currentPlan");
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const isCanceled = subscription.cancel_at_period_end;

  // POST /billing/cancel or /billing/resume
  const toggle = useApiMutation<void, unknown>({
    mutationFn: () =>
      apiClient.post(
        `/orgs/${orgId}/billing/${isCanceled ? "resume" : "cancel"}`,
      ),
    options: {
      onSuccess: () =>
        void queryClient.invalidateQueries({ queryKey: ["billing", orgId] }),
      onError: (error) =>
        showAlert(
          "error",
          (isAxiosError(error) && error.response?.data?.message) ||
            error.message,
        ),
    },
  });

  const end = subscription.trial_ends_at ?? subscription.current_period_end;

  return (
    <>
      <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#0b1026] via-[#0e1b38] to-[#0e5a6f] text-white shadow-sm">
        <CardContent className="flex h-full flex-col justify-between p-6 sm:p-7">
          <div>
            <Text size="xs" variant="white" className="opacity-70">
              {t("label")}
            </Text>
            <Title as="h2" size="2xl" variant="white" className="mt-2">
              {subscription.plan_name}
            </Title>
            <Text size="xs" variant="white" className="mt-2 opacity-75">
              {subscription.status}
              {end && ` · ${new Date(end).toLocaleDateString(locale)}`}
              {subscription.card &&
                ` · ${subscription.card.brand} •••• ${subscription.card.last4}`}
            </Text>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              type="button"
              onClick={() => setOpen(true)}
              className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white"
            >
              {t("addPayment")}
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-9 rounded-lg border-white/25 bg-white/5 px-4 text-xs text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/pricing">{t("comparePlans")}</Link>
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={toggle.isPending}
              onClick={() => toggle.mutate()}
              className="h-9 rounded-lg px-4 text-xs text-white/80 hover:bg-white/10 hover:text-white"
            >
              {t(isCanceled ? "resume" : "cancel")}
            </Button>
          </div>
        </CardContent>
      </Card>

      {open && <CheckoutModal onClose={() => setOpen(false)} />}
    </>
  );
};

export default CurrentPlanCard;
