"use client";

import { Controller } from "react-hook-form";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { useAccessRulesForm } from "../hooks/useAccessRulesForm";
import { RoomRulesFormValues } from "../schemas/roomSchema";
import { RoomItem } from "../types/RoomType";

interface AccessRulesModalProps {
  room: RoomItem | null;
  onClose: () => void;
  onSave: (roomId: string, rules: RoomRulesFormValues) => void | Promise<void>;
}

const RULE_KEYS: (keyof RoomRulesFormValues)[] = [
  "isPrivate",
  "allowGuests",
  "microphone",
  "camera",
  "screenShare",
  "recordingAllowed",
];

const DEFAULT_RULES: RoomRulesFormValues = {
  isPrivate: false,
  allowGuests: false,
  microphone: false,
  camera: true,
  screenShare: true,
  recordingAllowed: true,
};

const AccessRulesModal = ({ room, onClose, onSave }: AccessRulesModalProps) => {
  const t = useTranslations("dashboard.rooms.rulesModal");

  const { control, isSubmitting, onSubmit } = useAccessRulesForm({
    defaultValues: room?.rules ?? DEFAULT_RULES,
    onSave: async (values) => {
      if (!room) return;
      await onSave(room.id, values);
    },
    onClose,
  });

  if (!room) return null;

  return (
    <Dialog open={!!room} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="ds-bg-card max-w-md rounded-2xl border-border p-6">
        <DialogHeader className="space-y-1 text-start">
          <DialogTitle>
            <Title size="lg" variant="primary">
              {room.name}
            </Title>
          </DialogTitle>

          <DialogDescription>
            <Text size="xs" variant="secondary">
              {t("subtitle")}
            </Text>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="mt-2">
          <div className="divide-y divide-border">
            {RULE_KEYS.map((key) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4 py-3.5"
              >
                <Text size="sm" variant="primary" className="font-medium">
                  {t(`fields.${key}`)}
                </Text>

                <Controller
                  name={key}
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      aria-label={t(`fields.${key}`)}
                      className={cn(
                        "shrink-0",
                        "data-[state=checked]:bg-[#3b82f6]",
                      )}
                    />
                  )}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-9 rounded-lg px-4 text-xs"
            >
              {t("cancel")}
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
            >
              {isSubmitting ? t("saving") : t("save")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AccessRulesModal;
