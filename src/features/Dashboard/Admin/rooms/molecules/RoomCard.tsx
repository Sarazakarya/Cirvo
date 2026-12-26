"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { cn } from "@/lib/utils/utils";
import { Button } from "@/components/ui/button";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { RoomItem } from "../types/RoomType";

interface RoomCardProps {
  room: RoomItem;
  onOpenRules: (room: RoomItem) => void;
}

const RoomCard = ({ room, onOpenRules }: RoomCardProps) => {
  const t = useTranslations("dashboard.rooms");

  return (
    <div className="ds-bg-card border-border overflow-hidden rounded-2xl border shadow-xs transition hover:shadow-md">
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
        <Title size="sm" variant="primary">
          {room.name}
        </Title>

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

          <Text size="xs" variant="secondary">
            {t("insideCount", { count: room.insideCount })}
          </Text>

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

        <div className="mt-4 flex items-center gap-2">
          <Button
            asChild
            variant="outline"
            className="h-8 flex-1 rounded-lg border-border text-xs font-medium"
          >
            <Link href={`/admin/virtual-office?room=${room.id}`}>
              {t("goToRoom")}
            </Link>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenRules(room)}
            className="h-8 flex-1 rounded-lg border-border text-xs font-medium"
          >
            {t("accessRules")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
