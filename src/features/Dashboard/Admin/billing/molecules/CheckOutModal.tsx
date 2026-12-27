"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ErrorState } from "@/core/ui-states";

import {
  useCheckoutAccount,
  useCheckoutBilling,
  useCheckoutMutation,
} from "../hooks/useCheckout";

import CheckoutSkeleton from "./CheckOutMOdalSkeleton";

import type {
  BillingInterval,
  BillingPlan,
  PlanKey,
} from "../types/BillingType";

interface Props {
  defaultPlan?: PlanKey;
  onClose: () => void;
}

const CheckoutModal = ({ defaultPlan = "academy", onClose }: Props) => {
  const t = useTranslations("dashboard.checkout");
  const locale = useLocale();

  const [plan, setPlan] = useState<PlanKey>(defaultPlan);
  const [interval, setInterval] = useState<BillingInterval>("month");
  const [typedSeats, setTypedSeats] = useState<string | undefined>();

  const me = useCheckoutAccount();

  const orgId = me.data?.data.memberships[0]?.organization.id;

  const billing = useCheckoutBilling(orgId);
  const checkout = useCheckoutMutation(orgId ?? "");

  const billingData = billing.data?.data;

  const isPending = me.isPending || (Boolean(orgId) && billing.isPending);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!billingData || !orgId) return;

    const minimumSeats = Math.max(1, billingData.usage.seats.used);

    const seatsNumber = Number(typedSeats ?? billingData.subscription.seats);

    if (
      !Number.isInteger(seatsNumber) ||
      seatsNumber < minimumSeats ||
      seatsNumber > 100000 ||
      !billingData.payments_enabled
    ) {
      return;
    }

    checkout.mutate({
      plan,
      interval,
      seats: seatsNumber,
    });
  };

  const selectClass =
    "h-10 w-full rounded-xl border border-gray-300 bg-white px-3 text-sm outline-none transition focus:border-[#6254e7] focus:ring-2 focus:ring-[#6254e7]/15";

  const formatPrice = (amount: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: billingData?.currency ?? "USD",
      minimumFractionDigits: 2,
    }).format(amount);

  if (isPending) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-3 sm:p-5">
        <div className="my-auto max-h-[94dvh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl sm:p-8 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]">
          <CheckoutSkeleton />
        </div>
      </div>
    );
  }

  if (me.isError || billing.isError || !orgId || !billingData) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-3 sm:p-5"
        onClick={handleBackdropClick}
      >
        <div
          className="my-auto max-h-[94dvh] w-full max-w-6xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <ErrorState
            onRetry={() => {
              if (me.isError) void me.refetch();
              if (billing.isError) void billing.refetch();
            }}
          />
        </div>
      </div>
    );
  }

  const plans = billingData.plans;

  const selectedPlan = plans.find((item: BillingPlan) => item.key === plan);

  const minimumSeats = Math.max(1, billingData.usage.seats.used);

  const currentSeats = billingData.subscription.seats;

  const seats = typedSeats ?? String(Math.max(currentSeats, minimumSeats));

  const seatsNumber = Number(seats);

  const pricePerSeat = selectedPlan?.price_per_seat[interval] ?? 0;

  const totalPrice =
    pricePerSeat * (Number.isFinite(seatsNumber) ? seatsNumber : 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-3 sm:p-5"
      onClick={handleBackdropClick}
    >
      <form
        role="dialog"
        aria-modal="true"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="my-auto max-h-[94dvh] w-full max-w-6xl space-y-5 overflow-y-auto rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl sm:p-8 [scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]"
      >
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          {t("title")}
        </h2>

        <div className="flex rounded-xl bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setInterval("month")}
            className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              interval === "month"
                ? "bg-[#e8e5ff] text-[#5142c7] shadow-sm"
                : "text-gray-700"
            }`}
          >
            {t("month")}
          </button>

          <button
            type="button"
            onClick={() => setInterval("year")}
            className={`flex-1 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
              interval === "year"
                ? "bg-[#e8e5ff] text-[#5142c7] shadow-sm"
                : "text-gray-700"
            }`}
          >
            {t("year")}

            {billingData.yearly_months > 0 && (
              <span className="ms-2 text-xs">
                ·{" "}
                {t("monthsFree", {
                  count: billingData.yearly_months,
                })}
              </span>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {plans.map((item: BillingPlan) => {
            const isSelected = plan === item.key;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setPlan(item.key)}
                className={`min-h-32 rounded-2xl border-2 p-5 text-start transition ${
                  isSelected
                    ? "border-[#6254e7] bg-[#6254e7]/[0.03]"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-base font-semibold text-gray-900 sm:text-lg">
                    {item.name}
                  </span>

                  <span
                    className={`flex size-5 items-center justify-center rounded-full border ${
                      isSelected
                        ? "border-[#6254e7] bg-[#6254e7]"
                        : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="size-2 rounded-full bg-white" />
                    )}
                  </span>
                </div>

                <p className="text-lg font-semibold text-gray-900 sm:text-xl">
                  {formatPrice(item.price_per_seat[interval])}

                  <span className="ms-1 text-xs font-normal text-gray-600">
                    {t(interval === "month" ? "perSeatMonth" : "perSeatYear")}
                  </span>
                </p>

                <div className="mt-3 space-y-1 text-xs text-gray-500 sm:text-sm">
                  <p>
                    {item.limits.workspaces} {t("spaces")} ·{" "}
                    {item.limits.storage_gb} {t("gbRecordings")}
                  </p>

                  <p>
                    {item.limits.guest_minutes} {t("guestMinutes")}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="checkout-seats"
            className="text-sm font-semibold text-gray-900"
          >
            {t("seats")}
          </label>

          <Input
            id="checkout-seats"
            type="number"
            min={minimumSeats}
            max={100000}
            step={1}
            required
            value={seats}
            onChange={(e) => setTypedSeats(e.target.value)}
            className={selectClass}
          />

          <p className="text-xs text-gray-500">
            {t("minimumSeats", {
              count: minimumSeats,
            })}
          </p>
        </div>

        <div className="space-y-2 border-t border-gray-100 pt-4">
          <p className="text-xl font-bold text-gray-900">
            {formatPrice(totalPrice)}{" "}
            {t(interval === "month" ? "perMonth" : "perYear")}
          </p>

          <p className="text-xs text-gray-500">{t("unusedCredit")}</p>
        </div>

        {!billingData.payments_enabled && (
          <p className="text-sm text-red-600">{t("paymentsDisabled")}</p>
        )}

        <div className="flex flex-col-reverse justify-end gap-2 border-t border-gray-100 pt-4 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-11 rounded-xl px-7 text-sm"
          >
            {t("cancel")}
          </Button>

          <Button
            type="submit"
            variant="gradient"
            disabled={
              checkout.isPending ||
              !billingData.payments_enabled ||
              !selectedPlan ||
              !Number.isInteger(seatsNumber) ||
              seatsNumber < minimumSeats ||
              seatsNumber > 100000
            }
            className="h-11 rounded-xl px-7 text-sm"
          >
            {checkout.isPending ? t("processing") : t("continue")}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CheckoutModal;
