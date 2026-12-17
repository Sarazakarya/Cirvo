"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils/utils";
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
  const tPrivacy = useTranslations("rooms.privacy");

  const { register, errors, isSubmitting, onSubmit } = useNewRoomForm({
    onCreate,
    onClose,
  });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/25 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="new-room-title"
        onClick={(e) => e.stopPropagation()}
        className="ds-bg-card border-border w-full max-w-md rounded-2xl border p-6 shadow-xl"
      >
        <h2
          id="new-room-title"
          className="ds-text-lg ds-text-primary font-bold"
        >
          {t("title")}
        </h2>
        <p className="ds-text-xs ds-text-secondary mt-1">{t("subtitle")}</p>

        <form onSubmit={onSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="new-room-name"
              className="ds-text-xs ds-text-primary mb-1.5 block font-medium"
            >
              {t("nameLabel")}
            </label>
            <input
              id="new-room-name"
              type="text"
              placeholder={t("namePlaceholder")}
              aria-invalid={!!errors.name}
              {...register("name")}
              className={cn(
                "ds-bg-card border-border ds-text-primary ds-text-sm focus:border-primary focus:ring-primary/20 h-10 w-full rounded-lg border px-3 outline-none transition focus:ring-3",
                errors.name && "border-destructive",
              )}
            />
            {errors.name && (
              <p className="ds-text-xs ds-text-danger mt-1">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="new-room-privacy"
              className="ds-text-xs ds-text-primary mb-1.5 block font-medium"
            >
              {t("privacyLabel")}
            </label>
            <select
              id="new-room-privacy"
              {...register("privacy")}
              className="ds-bg-card border-border ds-text-primary ds-text-sm focus:border-primary focus:ring-primary/20 h-10 w-full rounded-lg border px-3 outline-none transition focus:ring-3"
            >
              {roomPrivacyOptions.map((option) => (
                <option key={option} value={option}>
                  {tPrivacy(option)}
                </option>
              ))}
            </select>
            {errors.privacy && (
              <p className="ds-text-xs ds-text-danger mt-1">
                {errors.privacy.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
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
              {isSubmitting ? t("creating") : t("create")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewRoomModal;
