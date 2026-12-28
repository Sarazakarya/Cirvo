"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useLocale } from "next-intl";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { getOffice, getOffices } from "../../rooms/api/rooms";
import * as api from "../api/accessLinks";

import type {
  ApiLink,
  AccessLink,
  AccessLinkType,
  CreateAccessLinkValues,
} from "../types/ccessLink.types";

const TYPES: Record<ApiLink["type"], AccessLinkType> = {
  private: "privateSpace",
  guest: "publicGuest",
  invite: "memberInvite",
  passwordless: "passwordless",
};

const MINUTES: Record<string, number> = {
  "15minutes": 15,
  "1day": 1440,
  "7days": 10080,
};

export const useAccessLinks = (orgId: string) => {
  const locale = useLocale();
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const [generatedLink, setGeneratedLink] = useState<string | null>(null);

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: ["access-links", orgId],
    });

  const query = useApiQuery({
    queryKey: ["access-links", orgId],
    queryFn: () => api.getLinks(orgId),
    options: {
      enabled: !!orgId,
    },
  });

  const rooms = useApiQuery({
    queryKey: ["access-link-rooms", orgId],
    queryFn: async () => {
      const officeId = (await getOffices(orgId)).data[0]?.id;

      return officeId ? (await getOffice(orgId, officeId)).data.rooms : [];
    },
    options: {
      enabled: !!orgId,
    },
  });

  const raw: ApiLink[] = query.data?.data ?? [];

  const links: AccessLink[] = raw.map((link) => ({
    id: link.id,
    url: link.url ?? "—",
    type: TYPES[link.type],
    destination: link.room?.name ?? link.label ?? "—",
    expires: link.expires_at
      ? new Date(link.expires_at).toLocaleDateString(locale)
      : "—",
    usage: `${link.uses_count} / ${link.max_uses ?? "∞"}`,
    status: link.status === "active" ? "active" : "revoked",
  }));

  const create = useApiMutation<
    CreateAccessLinkValues,
    Awaited<ReturnType<typeof api.createLink>>
  >({
    mutationFn: (values) => {
      const guest = values.type === "publicGuest";
      const minutes = MINUTES[values.expires];

      return api.createLink(orgId, {
        type: guest ? "guest" : "private",
        room_id: values.destination,
        expires_at: minutes
          ? new Date(Date.now() + minutes * 60_000).toISOString()
          : null,
        ...(guest && { max_uses: 20 }),
      });
    },
    options: {
      onSuccess: async (res) => {
        await refresh();

        const token = res.data.token ?? res.meta?.token;

        const url =
          res.data.url ??
          res.meta?.url ??
          (token ? `${window.location.origin}/links/${token}` : null);

        if (url) {
          setGeneratedLink(url);
        } else {
          showAlert("error", "Access link URL was not returned");
          console.log("Access link response:", res);
        }
      },
      onError: () => {
        showAlert("error", "Failed to create access link");
      },
    },
  });

  const revoke = useApiMutation<
    string,
    Awaited<ReturnType<typeof api.revokeLink>>
  >({
    mutationFn: (id) => api.revokeLink(orgId, id),
    options: {
      onSuccess: refresh,
      onError: () => {
        showAlert("error", "Failed to revoke access link");
      },
    },
  });

  const createLink = (
    values: CreateAccessLinkValues,
    onSuccess?: () => void,
  ) => {
    create.mutate(values, {
      onSuccess: () => {
        onSuccess?.();
      },
    });
  };

  return {
    links,
    rooms: rooms.data ?? [],
    generatedLink,

    closeGeneratedLink: () => setGeneratedLink(null),

    isPending: query.isPending || rooms.isPending,
    isError: query.isError || rooms.isError,
    refetch: query.refetch,

    stats: {
      active: links.filter((link) => link.status === "active").length,

      guests: raw
        .filter((link) => link.type === "guest")
        .reduce((total, link) => total + link.uses_count, 0),

      revoked: links.filter((link) => link.status === "revoked").length,
    },

    createLink,

    revokeLink: (id: string) => revoke.mutate(id),

    isCreating: create.isPending,
    isRevoking: revoke.isPending,
  };
};
