import { Lock } from "@/assets/icons/icons";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { cn } from "@/lib/utils/utils";
import Text from "@/shared/components/atoms/Text";
import Title from "@/shared/components/atoms/Title";

import InitialsAvatar from "../atoms/InitialsAvatar";
import RoomCard from "./RoomCard";

const Tile = ({ label, className }: { label: string; className: string }) => (
  <div
    className={cn(
      "flex min-h-16 items-end rounded-md border px-2 py-1.5 text-[10px]",
      className,
    )}
  >
    {label}
  </div>
);

const VirtualOfficeCard = ({ className }: { className?: string }) => {
  const t = useTranslations("features.office");

  return (
    <div
      className={cn(
        "ds-bg-muted flex flex-col gap-5 rounded-2xl border border-border p-6",
        className,
      )}
    >
      <div className="space-y-1.5">
        <Title as="h3" size="lg">
          {t("title")}
        </Title>

        <Text size="sm" className="max-w-md">
          {t("description")}
        </Text>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <RoomCard
          name={t("lobby")}
          label={
            <span className="rounded bg-foreground/80 px-1.5 py-0.5 text-[10px] text-background">
              {t("public")}
            </span>
          }
        >
          <InitialsAvatar initials="SA" tone="purple" />
          <InitialsAvatar initials="DM" tone="teal" />
          <InitialsAvatar initials="LK" tone="blue" />
        </RoomCard>

        <RoomCard
          highlighted
          name={t("mentorRoom")}
          label={
            <>
              <Lock className="size-3" />
              {t("private")}
            </>
          }
        >
          <div className="grid w-full grid-cols-2 gap-2">
            <Tile
              label={t("mentor")}
              className="border-primary bg-[#ece9ff] text-[#4b3fd0]"
            />
            <Tile
              label={t("student")}
              className="border-transparent bg-[#d6ecff] text-[#1d4ed8]"
            />
          </div>
        </RoomCard>

        <RoomCard name={t("lounge")} label={t("proximity")}>
          <div className="flex gap-1 rounded-full border border-dashed border-primary px-2 py-1">
            <InitialsAvatar initials="HM" tone="purple" />
            <InitialsAvatar initials="RJ" tone="orange" />
          </div>
          <InitialsAvatar initials="AD" tone="blue" />
        </RoomCard>

        <RoomCard name={t("focusRoom")} label={t("quiet")}>
          <InitialsAvatar initials="TZ" tone="teal" />
          <InitialsAvatar initials="MB" tone="orange" />
        </RoomCard>
      </div>

      <div className="ds-bg-card mt-auto flex flex-wrap items-center gap-3 rounded-xl px-3 py-2.5">
        <div className="flex -space-x-2 rtl:space-x-reverse">
          {(["purple", "teal", "orange", "blue", "pink"] as const).map(
            (tone, index) => (
              <InitialsAvatar
                key={tone}
                initials={["AK", "LB", "MR", "SN", "OA"][index]}
                tone={tone}
                className="size-6 ring-2 ring-card"
              />
            ),
          )}
        </div>

        <Text size="xs" variant="primary" className="flex-1">
          {t("online")}
        </Text>

        <Link
          href="/register"
          className="ds-text-xs ds-text-brand font-medium hover:underline"
        >
          {t("demo")}
        </Link>
      </div>
    </div>
  );
};

export default VirtualOfficeCard;
