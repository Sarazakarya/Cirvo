"use client";

import { useQueries } from "@tanstack/react-query";
import apiClient from "@/services/ApiClient";

export function useVisibleRooms<T extends { id: string; privacy: string }>(
  orgId: string,
  officeId: string | undefined,
  rooms: T[],
) {
  const toCheck = rooms.filter(
    (room) => room.privacy === "private" && !("members" in room),
  );

  const checks = useQueries({
    queries: toCheck.map((room) => ({
      queryKey: ["room-access", orgId, officeId, room.id],
      queryFn: () =>
        apiClient.get(
          `/orgs/${orgId}/workspaces/${officeId}/rooms/${room.id}/conversation`,
        ),
      enabled: Boolean(officeId),
      retry: false,
    })),
  });

  const allowed = new Set(
    toCheck
      .filter((_, index) => checks[index]?.isSuccess)
      .map((room) => room.id),
  );

  return rooms.filter(
    (room) =>
      room.privacy !== "private" || "members" in room || allowed.has(room.id),
  );
}
