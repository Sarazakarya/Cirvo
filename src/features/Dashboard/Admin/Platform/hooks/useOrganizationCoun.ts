"use client";

import { useQuery } from "@tanstack/react-query";
import { getOrganizations } from "../api/platform";

export default function useOrganizationCounts() {
  const pendingQuery = useQuery({
    queryKey: ["platform-organizations", "pending"],
    queryFn: () => getOrganizations("pending"),
  });

  const rejectedQuery = useQuery({
    queryKey: ["platform-organizations", "rejected"],
    queryFn: () => getOrganizations("rejected"),
  });

  return {
    counts: {
      pending:
        pendingQuery.data?.data?.meta?.total ??
        pendingQuery.data?.data?.data?.length ??
        0,

      rejected:
        rejectedQuery.data?.data?.meta?.total ??
        rejectedQuery.data?.data?.data?.length ??
        0,
    },
    isLoading: pendingQuery.isPending || rejectedQuery.isPending,
  };
}
