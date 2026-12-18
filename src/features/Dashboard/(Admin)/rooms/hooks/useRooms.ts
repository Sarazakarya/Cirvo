import { useState } from "react";

import { initialRooms } from "../data/rooms";
import { NewRoomFormValues, RoomRulesFormValues } from "../schemas/roomSchema";
import { RoomItem } from "../types/RoomType";

const useRooms = () => {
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
      id: `${values.name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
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

  return {
    rooms,
    selectedRoom,
    setSelectedRoom,
    isNewModalOpen,
    setIsNewModalOpen,
    handleSaveRules,
    handleCreateRoom,
  };
};

export default useRooms;
