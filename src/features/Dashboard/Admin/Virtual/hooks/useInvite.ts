"use client";

import { useMutation } from "@tanstack/react-query";
import { createAccessLink, type LinkPayload } from "../api/invite";

export function useInvite(orgId: string) {
  return useMutation({
    mutationFn: (data: LinkPayload) => createAccessLink(orgId, data),
  });
}
