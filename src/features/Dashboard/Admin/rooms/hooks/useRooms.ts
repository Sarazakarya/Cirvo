"use client";
import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import type { NewRoomFormValues } from "../schemas/roomSchema";
import type { RoomItem, RoomRules } from "../types/RoomType";
import {
  ApiOffice,
  createRoom,
  getOffice,
  getOffices,
  updateRoom,
} from "../api/rooms";

const findFreeSpot = ({ map, rooms }: ApiOffice) => {
  const width = 6;
  const height = 5;

  for (let y = 1; y + height < map.height; y++) {
    for (let x = 1; x + width < map.width; x++) {
      const isTaken = rooms.some(
        ({ bounds }) =>
          x < bounds.x + bounds.w &&
          x + width > bounds.x &&
          y < bounds.y + bounds.h &&
          y + height > bounds.y,
      );

      if (!isTaken) return { x, y, w: width, h: height };
    }
  }

  return null;
};

export default function useRooms(orgId: string) {
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);

  const offices = useApiQuery({
    queryKey: ["rooms-offices", orgId],
    queryFn: () => getOffices(orgId),
    options: { enabled: !!orgId },
  });

  const officeId = offices.data?.data[0]?.id;

  const office = useApiQuery({
    queryKey: ["rooms-office", orgId, officeId],
    queryFn: () => getOffice(orgId, officeId!),
    options: { enabled: !!officeId },
  });

  const rooms: RoomItem[] = useMemo(
    () =>
      (office.data?.data.rooms ?? []).map((room) => ({
        id: room.id,
        name: room.name,
        privacy: room.privacy,
        rules: {
          guests_allowed: room.guests_allowed,
          microphone_allowed: room.microphone_allowed,
          camera_allowed: room.camera_allowed,
          screen_share_allowed: room.screen_share_allowed,
          recording_allowed: room.recording_allowed,
        },
        themeBg: "bg-primary/10",
        tileColor: "bg-primary",
        badgeBg: "bg-primary/10",
        badgeText: "text-primary",
        insideCount: 0,
        avatars: [],
      })),
    [office.data],
  );

  const refreshRooms = () =>
    queryClient.invalidateQueries({
      queryKey: ["rooms-office", orgId],
    });

  const handleSaveRules = async (roomId: string, rules: RoomRules) => {
    try {
      await updateRoom(orgId, officeId!, roomId, rules);
      await refreshRooms();
    } catch (error) {
      showAlert("error", "Failed to save room rules");
      throw error;
    }
  };

  const handleCreateRoom = async (values: NewRoomFormValues) => {
    const bounds = office.data ? findFreeSpot(office.data.data) : null;

    if (!officeId || !bounds) {
      showAlert("error", "No available space on the map");
      throw new Error("No free space");
    }

    try {
      await createRoom(orgId, officeId, { ...values, bounds });
      await refreshRooms();
    } catch (error) {
      showAlert("error", "Failed to create room");
      throw error;
    }
  };

  return {
    rooms,
    isPending: offices.isPending || (!!officeId && office.isPending),
    isError: offices.isError || office.isError,
    selectedRoom: rooms.find((room) => room.id === selectedId) ?? null,
    setSelectedRoom: (room: RoomItem | null) => setSelectedId(room?.id ?? null),
    isNewModalOpen,
    setIsNewModalOpen,
    handleSaveRules,
    handleCreateRoom,
  };
}
