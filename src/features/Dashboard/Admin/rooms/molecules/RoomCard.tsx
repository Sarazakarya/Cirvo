"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import { cn } from "@/lib/utils/utils";
import { RoomItem } from "../types/RoomType";

interface RoomCardProps {
  room: RoomItem;
  onOpenRules: (room: RoomItem) => void;
}

const RoomCard = ({ room, onOpenRules }: RoomCardProps) => {
  const t = useTranslations("dashboard.rooms");

  return (
    <div className="ds-bg-card border-border overflow-hidden rounded-2xl border shadow-xs transition hover:shadow-md">
      {/* Isometric Visual Preview */}
      <div
        className={cn(
          "relative flex h-28 items-center justify-center overflow-hidden",
          room.themeBg,
        )}
      >
        <div className="flex items-center gap-5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={cn(
                "block h-6 w-10 rotate-[-18deg] skew-x-[35deg] rounded-sm opacity-90 shadow-sm",
                room.tileColor,
                i === 1 && "translate-y-2",
              )}
            />
          ))}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4">
        <h3 className="ds-text-sm ds-text-primary font-semibold">
          {room.name}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
              room.badgeBg,
              room.badgeText,
            )}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {t(`privacy.${room.privacy}`)}
          </span>

          <span className="ds-text-xs ds-text-secondary">
            {t("insideCount", { count: room.insideCount })}
          </span>

          {room.avatars.length > 0 && (
            <div className="flex -space-x-1.5 rtl:space-x-reverse">
              {room.avatars.slice(0, 4).map((avatar, idx) => (
                <span
                  key={`${room.id}-avatar-${idx}`}
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full text-[9px] font-semibold text-white ring-2 ring-white dark:ring-[#191c32]",
                    avatar.bg,
                  )}
                >
                  {avatar.initials}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 flex items-center gap-2">
          <Link
            href={`/office/${room.id}`}
            className="border-border ds-text-primary hover:ds-bg-muted flex h-8 flex-1 items-center justify-center rounded-lg border text-xs font-medium transition"
          >
            {t("goToRoom")}
          </Link>

          <button
            type="button"
            onClick={() => onOpenRules(room)}
            className="border-border ds-text-primary hover:ds-bg-muted flex h-8 flex-1 items-center justify-center rounded-lg border text-xs font-medium transition"
          >
            {t("accessRules")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
