// AdminHome/hooks/useOverview.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboard, getPendingRequests, getPresence } from "../api/overView";

export function useDashboard(orgId: string, from: string, to: string) {
  return useQuery({
    queryKey: ["dashboard", orgId, from, to],
    queryFn: () => getDashboard(orgId, from, to),
  });
}

export function usePresence(orgId: string) {
  return useQuery({
    queryKey: ["presence", orgId],
    queryFn: () => getPresence(orgId),
    refetchInterval: 30000,
  });
}

export function usePendingRequests(orgId: string) {
  return useQuery({
    queryKey: ["pending-requests", orgId],
    queryFn: () => getPendingRequests(orgId),
  });
}
