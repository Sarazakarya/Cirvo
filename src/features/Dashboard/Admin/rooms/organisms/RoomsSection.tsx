"use client";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import AccessRulesModal from "../molecules/AccessRulesModal";
import NewRoomModal from "../molecules/NewRoomModal";
import RoomCard from "../molecules/RoomCard";

import useRooms from "../hooks/useRooms";
import { ErrorState } from "@/core/ui-states";
import RoomsSectionSkeleton from "../molecules/RoomsSectionSkeleton";

const RoomsSection = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.rooms");

  const {
    rooms,
    selectedRoom,
    setSelectedRoom,
    isNewModalOpen,
    setIsNewModalOpen,
    handleSaveRules,
    handleCreateRoom,
    isError,
    isPending,
  } = useRooms(orgId);

  if (isPending) return <RoomsSectionSkeleton />;
  if (isError) return <ErrorState />;

  return (
    <section className="w-full">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Title as="h1" size="2xl" variant="primary">
            {t("title")}
          </Title>

          <Text size="xs" variant="secondary" className="mt-1">
            {t("subtitle")}
          </Text>
        </div>

        <Button
          type="button"
          onClick={() => setIsNewModalOpen(true)}
          className="h-9 w-fit rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
        >
          <Plus className="size-4" />
          {t("newRoom")}
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} onOpenRules={setSelectedRoom} />
        ))}
      </div>

      <AccessRulesModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onSave={handleSaveRules}
      />

      <NewRoomModal
        open={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
        onCreate={handleCreateRoom}
      />
    </section>
  );
};

export default RoomsSection;
