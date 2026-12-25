// Virtual/hooks/useOffices.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { getOffice, getOffices } from "../api/virtual";

export function useOffices(orgId: string) {
  return useQuery({
    queryKey: ["offices", orgId],
    queryFn: () => getOffices(orgId),
  });
}

export function useOffice(orgId: string, officeId?: string) {
  return useQuery({
    queryKey: ["office", orgId, officeId],
    queryFn: () => getOffice(orgId, officeId!),
    enabled: Boolean(officeId),
  });
}
