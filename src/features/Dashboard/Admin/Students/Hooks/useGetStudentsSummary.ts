"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getSummary } from "../api/students";

export type Period = "week" | "month";

const useGetStudentsSummary = (orgId: string, period: Period) =>
  useApiQuery({
    queryKey: ["students-summary", orgId, period],
    queryFn: () => getSummary(orgId, period),
    options: {
      enabled: Boolean(orgId),
    },
  });

export default useGetStudentsSummary;