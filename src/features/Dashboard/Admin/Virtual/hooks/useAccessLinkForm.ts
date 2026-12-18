"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";

import {
  type AccessLinkValues,
  createAccessLinkSchema,
} from "../schma/accessLinkSchema";

import { addDays, toYMD } from "@/shared/utils/data";

const useAccessLinkForm = (open: boolean) => {
  const tv = useTranslations("dashboard.virtualOffice.dialog.validation");

  const [createdLink, setCreatedLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AccessLinkValues>({
    resolver: zodResolver(createAccessLinkSchema((key) => tv(key))),
    defaultValues: {
      expires: toYMD(addDays(new Date(), 7)),
      participantCap: 20,
      hostApproval: true,
      microphone: true,
      camera: true,
      screenShare: true,
      chat: true,
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        expires: toYMD(addDays(new Date(), 7)),
        participantCap: 20,
        hostApproval: true,
        microphone: true,
        camera: true,
        screenShare: true,
        chat: true,
      });

      setCreatedLink(null);
      setCopied(false);
    }
  }, [open, reset]);

  const onSubmit = () => {
    const link = `https://cirvo.app/j/${Math.random().toString(36).slice(2, 10)}`;

    setCreatedLink(link);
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
    isSubmitting,
    createdLink,
    copied,
    onSubmit,
    copyLink,
  };
};

export default useAccessLinkForm;