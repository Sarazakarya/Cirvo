"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { roomPrivacyOptions } from "../data/rooms";
import { useNewRoomForm } from "../hooks/useNewRoomForm";
import { NewRoomFormValues } from "../schemas/roomSchema";

interface NewRoomModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (values: NewRoomFormValues) => void | Promise<void>;
}

const NewRoomModal = ({ open, onClose, onCreate }: NewRoomModalProps) => {
  const t = useTranslations("dashboard.rooms.newRoomModal");
  const tPrivacy = useTranslations("dashboard.rooms.privacy");

  const { register, errors, isSubmitting, onSubmit, setValue, watch } =
    useNewRoomForm({
      onCreate,
      onClose,
    });

  const selectedPrivacy = watch("privacy");

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="ds-bg-card max-w-md rounded-2xl border-border p-6">
        <DialogHeader className="space-y-1 text-start">
          <DialogTitle className="ds-text-lg ds-text-primary font-extrabold capitalize">
            {t("title")}
          </DialogTitle>

          <DialogDescription>
            <Text size="xs" variant="secondary">
              {t("subtitle")}
            </Text>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <div className="space-y-1.5">
            <Text size="xs" variant="primary" className="font-medium">
              {t("nameLabel")}
            </Text>

            <Input
              id="new-room-name"
              type="text"
              placeholder={t("namePlaceholder")}
              aria-invalid={!!errors.name}
              {...register("name")}
              className="ds-bg-card border-border ds-text-primary h-10 rounded-lg text-sm focus-visible:border-primary focus-visible:ring-primary/20"
            />

            {errors.name && (
              <Text size="xs" variant="red">
                {errors.name.message}
              </Text>
            )}
          </div>

          <div className="space-y-1.5">
            <Text size="xs" variant="primary" className="font-medium">
              {t("privacyLabel")}
            </Text>

            <Select
              value={selectedPrivacy}
              onValueChange={(value) => {
                if (value) {
                  setValue("privacy", value as NewRoomFormValues["privacy"], {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                }
              }}
            >
              <SelectTrigger
                id="new-room-privacy"
                aria-invalid={!!errors.privacy}
                className="ds-bg-card border-border ds-text-primary h-10 w-full rounded-lg text-sm focus:ring-primary/20"
              >
                <SelectValue placeholder={t("privacyLabel")} />
              </SelectTrigger>

              <SelectContent>
                {roomPrivacyOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {tPrivacy(option)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {errors.privacy && (
              <Text size="xs" variant="red">
                {errors.privacy.message}
              </Text>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-9 rounded-lg px-4 text-xs font-medium"
            >
              {t("cancel")}
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs transition hover:opacity-95 disabled:opacity-60"
            >
              {isSubmitting ? t("creating") : t("create")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewRoomModal;
