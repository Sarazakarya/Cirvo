"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { initialRooms } from "../data/rooms";
import AccessRulesModal from "../molecules/AccessRulesModal";
import NewRoomModal from "../molecules/NewRoomModal";
import RoomCard from "../molecules/RoomCard";
import { NewRoomFormValues, RoomRulesFormValues } from "../schemas/roomSchema";
import { RoomItem } from "../types/RoomType";

const RoomsSection = () => {
  const t = useTranslations("dashboard.rooms");
  const [rooms, setRooms] = useState<RoomItem[]>(initialRooms);
  const [selectedRoom, setSelectedRoom] = useState<RoomItem | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const handleSaveRules = (roomId: string, rules: RoomRulesFormValues) => {
    setRooms((prev) =>
      prev.map((room) => (room.id === roomId ? { ...room, rules } : room)),
    );
  };

  const handleCreateRoom = (values: NewRoomFormValues) => {
    const newRoom: RoomItem = {
      id: values.name.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now(),
      name: values.name,
      privacy: values.privacy,
      insideCount: 0,
      maxCapacity: 15,
      themeBg: "bg-[#ebf4ff]",
      tileColor: "bg-[#8ebeff]",
      badgeBg:
        values.privacy === "public"
          ? "bg-[#e6f7ee]"
          : values.privacy === "invite_only"
            ? "bg-[#fff0f0]"
            : "bg-[#edf5ff]",
      badgeText:
        values.privacy === "public"
          ? "text-[#16a36a]"
          : values.privacy === "invite_only"
            ? "text-[#e5484d]"
            : "text-[#3988e8]",
      avatars: [],
      rules: {
        isPrivate: values.privacy === "private",
        allowGuests: values.privacy === "guests_allowed",
        microphone: true,
        camera: true,
        screenShare: true,
        recordingAllowed: false,
      },
    };
    setRooms((prev) => [...prev, newRoom]);
  };

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="ds-text-primary text-2xl font-bold tracking-tight">
            {t("title")}
          </h1>
          <p className="ds-text-xs ds-text-secondary mt-1">{t("subtitle")}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsNewModalOpen(true)}
          className="inline-flex h-9 w-fit items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs transition hover:opacity-95"
        >
          <Plus className="size-4" />
          <span>{t("newRoom")}</span>
        </button>
      </div>

      {/* Rooms Grid */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            onOpenRules={(r) => setSelectedRoom(r)}
          />
        ))}
      </div>

      {/* Modals */}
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
