"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { HelpCircle, Mic } from "lucide-react";
import { useMe } from "@/features/auth/hooks/useMe";
import type { Box, Office } from "../types/officeType";

interface Props {
  office: Office;
  onJoinRoom: (roomId: string) => void;
}

type Point = { x: number; y: number };

const isInside = (p: Point, box: Box) =>
  p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h;

const MOVES: Record<string, [number, number]> = {
  KeyW: [0, -1],
  KeyS: [0, 1],
  KeyA: [-1, 0],
  KeyD: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
};

const OfficeStage = ({ office, onJoinRoom }: Props) => {
  const { map, rooms = [] } = office;
  const { user } = useMe();

  const [position, setPosition] = useState<Point>(map.spawn);
  const [status, setStatus] = useState("Available");
  const [showHelp, setShowHelp] = useState(false);

  const currentRoom = rooms.find((room) => isInside(position, room.bounds));
  const place = currentRoom?.name ?? "Open area";
  const name = user?.name ?? "...";

  // Turn a map box into CSS percentages
  const boxStyle = (box: Box) => ({
    left: `${(box.x / map.width) * 100}%`,
    top: `${(box.y / map.height) * 100}%`,
    width: `${(box.w / map.width) * 100}%`,
    height: `${(box.h / map.height) * 100}%`,
  });

  const moveTo = (next: Point) => {
    const isOutside =
      next.x < 0 || next.y < 0 || next.x > map.width || next.y > map.height;
    const isBlocked =
      map.obstacles.some((box) => isInside(next, box)) ||
      map.furniture.some((item) => item.solid && isInside(next, item));

    if (!isOutside && !isBlocked) setPosition(next);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const move = MOVES[e.code];
    if (!move) return;

    e.preventDefault();
    const step = map.width / 60;
    moveTo({ x: position.x + move[0] * step, y: position.y + move[1] * step });
  };

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    moveTo({
      x: ((e.clientX - rect.left) / rect.width) * map.width,
      y: ((e.clientY - rect.top) / rect.height) * map.height,
    });
  };

  return (
    <div dir="ltr" className="overflow-hidden rounded-3xl bg-[#1b2148]">
      <div className="relative">
        {/* Floor */}
        <div
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onClick={handleClick}
          className="relative w-full cursor-pointer outline-none"
          style={{
            aspectRatio: `${map.width} / ${map.height}`,
            backgroundImage:
              "repeating-conic-gradient(#1e2550 0% 25%, #1b2148 0% 50%)",
            backgroundSize: "80px 80px",
          }}
        >
          {rooms.map((room) => (
            <div
              key={room.id}
              style={boxStyle(room.bounds)}
              className="absolute rounded-xl border-2 border-indigo-400/60 bg-indigo-500/20"
            >
              <span className="p-2 text-xs text-indigo-100">{room.name}</span>
            </div>
          ))}

          {map.obstacles.map((box, i) => (
            <div
              key={i}
              style={boxStyle(box)}
              className="absolute rounded bg-slate-600"
            />
          ))}

          {map.furniture.map((item, i) => (
            <div
              key={i}
              title={item.kind}
              // some items may come without a size
              style={boxStyle({ ...item, w: item.w ?? 1, h: item.h ?? 1 })}
              className="absolute rounded-md bg-violet-600/80"
            />
          ))}

          {/* Me */}
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center transition-all duration-150"
            style={{
              left: `${(position.x / map.width) * 100}%`,
              top: `${(position.y / map.height) * 100}%`,
            }}
          >
            <div className="mx-auto flex size-9 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-sm font-bold text-white">
              {name.charAt(0)}
            </div>
            <span className="text-xs whitespace-nowrap text-white">{name}</span>
          </div>
        </div>

        {/* Online list */}
        <details
          open
          className="absolute top-3 left-3 w-56 rounded-2xl bg-[#0f1535] p-4 text-white"
        >
          <summary className="cursor-pointer text-sm font-bold">
            Online · 1
          </summary>
          <p className="mt-3 text-sm">{name} (you)</p>
          <p className="text-xs text-slate-400">{place}</p>
        </details>

        {/* Where am I */}
        <div className="absolute top-3 right-3 flex items-center gap-2 rounded-2xl bg-[#0f1535] px-4 py-2 text-sm text-white">
          <span className="text-slate-400">You are in</span>
          <b>{place}</b>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-lg bg-[#0a0f2b] px-2 py-1 text-xs"
          >
            <option>Available</option>
            <option>Busy</option>
          </select>
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          {showHelp && (
            <div className="mb-2 w-72 rounded-3xl bg-white p-5 text-sm text-slate-700">
              <p>Move with WASD or click the floor.</p>
              <p className="mt-2">Walk into a room to join its audio.</p>
              <p className="mt-2">
                Camera and screen sharing work inside rooms.
              </p>
            </div>
          )}

          <div className="flex justify-center gap-2 rounded-2xl bg-[#0f1535] p-2">
            <button
              type="button"
              disabled={!currentRoom}
              onClick={() => currentRoom && onJoinRoom(currentRoom.id)}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c6cf5] to-[#3b82f6] px-5 py-3 text-sm font-bold whitespace-nowrap text-white disabled:opacity-50"
            >
              <Mic className="size-4" />
              Join audio
            </button>
            <button
              type="button"
              aria-label="Help"
              onClick={() => setShowHelp(!showHelp)}
              className="rounded-xl px-3 text-white hover:bg-white/10"
            >
              <HelpCircle className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeStage;
