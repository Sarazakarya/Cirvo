"use client";

import { Controller } from "react-hook-form";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
import { useAccessRulesForm } from "../hooks/useAccessRulesForm";
import { RoomRulesFormValues } from "../schemas/roomSchema";
import { RoomItem } from "../types/RoomType";

interface AccessRulesModalProps {
  room: RoomItem | null;
  onClose: () => void;
  onSave: (roomId: string, rules: RoomRulesFormValues) => void | Promise<void>;
}

const ruleKeys: (keyof RoomRulesFormValues)[] = [
  "isPrivate",
  "allowGuests",
  "microphone",
  "camera",
  "screenShare",
  "recordingAllowed",
];

const AccessRulesModal = ({ room, onClose, onSave }: AccessRulesModalProps) => {
  const t = useTranslations("dashboard.rooms.rulesModal");

  const { control, isSubmitting, onSubmit } = useAccessRulesForm({
    defaultValues: room?.rules ?? {
      isPrivate: false,
      allowGuests: false,
      microphone: false,
      camera: true,
      screenShare: true,
      recordingAllowed: true,
    },
    onSave: async (values) => {
      if (!room) return;
      await onSave(room.id, values);
    },
    onClose,
  });

  if (!room) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="access-rules-title"
        onClick={(e) => e.stopPropagation()}
        className="ds-bg-card border-border w-full max-w-md rounded-2xl border p-6 shadow-xl"
      >
        <h2
          id="access-rules-title"
          className="ds-text-lg ds-text-primary font-bold"
        >
          {room.name}
        </h2>
        <p className="ds-text-xs ds-text-secondary mt-1">{t("subtitle")}</p>

        <form onSubmit={onSubmit} className="mt-5">
          <div className="divide-border divide-y">
            {ruleKeys.map((key) => (
              <div
                key={key}
                className="flex items-center justify-between py-3.5"
              >
                <span className="ds-text-sm ds-text-primary font-medium">
                  {t(`fields.${key}`)}
                </span>

                <Controller
                  name={key}
                  control={control}
                  render={({ field }) => (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={field.value}
                      onClick={() => field.onChange(!field.value)}
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors",
                        field.value
                          ? "bg-[#3b82f6]"
                          : "bg-[#cbd5e1] dark:bg-[#334155]",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block size-3.5 transform rounded-full bg-white shadow-xs transition-transform",
                          field.value
                            ? "translate-x-[18px] rtl:-translate-x-[18px]"
                            : "translate-x-[3px] rtl:-translate-x-[3px]",
                        )}
                      />
                    </button>
                  )}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="border-border ds-text-primary hover:ds-bg-muted h-9 rounded-lg border px-4 text-xs font-medium transition"
            >
              {t("cancel")}
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="h-9 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs transition hover:opacity-95 disabled:opacity-60"
            >
              {isSubmitting ? t("saving") : t("save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccessRulesModal;
