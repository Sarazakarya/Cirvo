"use client";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getMediaToken } from "../api/media";

export function useMediaToken(
  orgId: string,
  officeId: string,
  roomId: string,
) {
  return useApiQuery({
    queryKey: ["media-token", orgId, officeId, roomId],
    queryFn: () => getMediaToken(orgId, officeId, roomId),
    options: {
      enabled: Boolean(orgId && officeId && roomId),
      staleTime: Infinity,
      gcTime: 0,
      retry: false,
      refetchOnWindowFocus: false,
    },
  });
}