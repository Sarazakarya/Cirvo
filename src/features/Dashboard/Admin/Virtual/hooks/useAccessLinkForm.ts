"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { isAxiosError } from "axios";

import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useAlert } from "@/shared/hooks/useAlert";
import type { ApiErrorResponse } from "@/shared/types/api-error-response";
import { addDays, toYMD } from "@/shared/utils/data";

import {
  createAccessLink,
  type CreateLinkResponse,
  type LinkPayload,
} from "../api/invite";
import {
  type AccessLinkValues,
  createAccessLinkSchema,
} from "../schma/accessLinkSchema";
import { useOffice, useOffices } from "./useOffice";

const useAccessLinkForm = (orgId: string) => {
  const t = useTranslations("dashboard.virtualOffice.dialog");
  const { showAlert } = useAlert();

  const offices = useOffices(orgId);
  const details = useOffice(orgId, offices.data?.data[0]?.id);

  const [createdLink, setCreatedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AccessLinkValues>({
    resolver: zodResolver(
      createAccessLinkSchema((key) => t(`validation.${key}`)),
    ),
    defaultValues: {
      type: "guest",
      expires: toYMD(addDays(new Date(), 7)),
      participantCap: 20,
      hostApproval: true,
      microphone: true,
      camera: true,
      screenShare: true,
      chat: true,
    },
  });

  const type = useWatch({ control, name: "type" });

  const rooms = (details.data?.data.rooms ?? []).filter(
    (room) => type !== "guest" || room.guests_allowed,
  );

  const { isPending, isError, mutate } = useApiMutation<
    LinkPayload,
    CreateLinkResponse
  >({
    mutationFn: (data) => createAccessLink(orgId, data),
    options: {
      onSuccess: (response) => {
        console.log("access-link response:", response);

        const url = response.data.url ?? response.meta?.url;
        const token = response.data.token ?? response.meta?.token;
        const link =
          url ?? (token ? `${window.location.origin}/links/${token}` : null);

        if (!link) {
          showAlert("error", t("error"));
          return;
        }

        setCreatedLink(link);
      },
      onError: (error) => {
        const body = isAxiosError<ApiErrorResponse>(error)
          ? (error.response?.data as {
              message?: string;
              errors?: Record<string, string[]>;
            })
          : undefined;

        const messages = Object.values(body?.errors ?? {})
          .flat()
          .join(" ");

        showAlert("error", messages || body?.message || t("error"));
      },
    },
  });

  const onSubmit = (v: AccessLinkValues) => {
    const room_id = rooms.find((r) => r.id === v.room)?.id ?? null;
    const expires_at = new Date(`${v.expires}T23:59:59`).toISOString();

    mutate(
      v.type === "guest"
        ? {
            type: "guest",
            room_id,
            expires_at,
            max_uses: v.participantCap,
            requires_approval: v.hostApproval,
            permissions: {
              microphone: v.microphone,
              camera: v.camera,
              screen_share: v.screenShare,
              chat: v.chat,
            },
          }
        : { type: "private", room_id, expires_at },
    );
  };

  const copyLink = async () => {
    if (!createdLink) return;

    try {
      await navigator.clipboard.writeText(createdLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return {
    register,
    handleSubmit,
    control,
    errors,
    isSubmitting: isPending,
    rooms,
    createdLink,
    copied,
    submitError: isError,
    onSubmit,
    copyLink,
  };
};

export default useAccessLinkForm;
