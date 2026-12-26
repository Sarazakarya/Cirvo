"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getSummary } from "../api/students";

type Period = "week" | "month";

const useGetStudentsSummary = (orgId: string, period: Period) =>
  useApiQuery({
    queryKey: ["students-summary", orgId, period],
    queryFn: () => getSummary(orgId, period),
    options: {
      enabled: !!orgId,
    },
  });

export default useGetStudentsSummary;
