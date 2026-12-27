
"use client";

import { useLocale } from "next-intl";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getPlans } from "../api/getPlans";

export function usePlans() {
  const locale = useLocale();

  return useApiQuery({
    queryKey: ["plans", locale],
    queryFn: () => getPlans(locale),
  });
}
