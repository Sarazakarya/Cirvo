"use client";

import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getStudents } from "../api/students";

const useGetStudents = (orgId: string) =>
  useApiQuery({
    queryKey: ["students", orgId],
    queryFn: () => getStudents(orgId),
    options: {
      enabled: !!orgId,
    },
  });

export default useGetStudents;
