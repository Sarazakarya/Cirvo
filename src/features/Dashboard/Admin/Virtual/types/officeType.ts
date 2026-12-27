export type Box = { x: number; y: number; w: number; h: number };

export type Room = {
  id: string;
  name: string;
  privacy: "public" | "private";
  bounds: Box;
  floor: string;
  guests_allowed: boolean;
  microphone_allowed: boolean;
  camera_allowed: boolean;
  screen_share_allowed: boolean;
  recording_allowed: boolean;
};

export type Office = {
  id: string;
  name: string;
  map: {
    width: number;
    height: number;
    spawn: { x: number; y: number };
    theme: string;
    obstacles: Box[];
    furniture: (Box & { kind: string; rotated: boolean; solid: boolean })[];
  };
  rooms: Room[];
};

export type OfficesResponse = { data: Office[] };

export interface RoomMeetingProps {
  orgId: string;
  officeId: string;
  roomId: string;
  onLeave: () => void;
}