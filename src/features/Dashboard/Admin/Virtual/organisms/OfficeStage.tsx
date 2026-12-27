"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { HelpCircle, Mic } from "lucide-react";
import { useMe } from "@/features/auth/hooks/useMe";
import Avatar, { type Direction } from "../molecules/Avatar";
import Furniture from "../molecules/Furniture";
import type { Box, Office } from "../types/officeType";

interface Props {
  office: Office;
  onJoinRoom: (roomId: string) => void;
}

type Point = { x: number; y: number };

const isInside = (p: Point, box: Box) =>
  p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h;

const lines = (color: string, angle: number, size: number) =>
  `repeating-linear-gradient(${angle}deg, transparent 0 ${size - 2}px, ${color} ${size - 2}px ${size}px)`;

// One floor for each room: wood, carpet, tiles
const ROOM_FLOORS = [
  { backgroundColor: "#d9a86c", backgroundImage: lines("#b9854c", 0, 22) },
  { backgroundColor: "#8fb8c9", backgroundImage: lines("#7fa9bb", 45, 12) },
  {
    backgroundColor: "#e9e2d0",
    backgroundImage: `${lines("#d3c9b0", 0, 34)}, ${lines("#d3c9b0", 90, 34)}`,
  },
  { backgroundColor: "#a9bf8f", backgroundImage: lines("#99b07f", -45, 12) },
];

// e.code works with an Arabic keyboard too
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

  const [position, setPosition] = useState<Point>({
    x: map.width / 2,
    y: map.height / 2,
  });
  const [direction, setDirection] = useState<Direction>("down");
  const [walking, setWalking] = useState(false);
  const [duration, setDuration] = useState(150);
  const [status, setStatus] = useState("Available");
  const [showHelp, setShowHelp] = useState(false);

  // Big rooms first, so a small room inside them is drawn on top
  const sortedRooms = [...rooms].sort(
    (a, b) => b.bounds.w * b.bounds.h - a.bounds.w * a.bounds.h,
  );
  // The smallest room that contains me
  const currentRoom = sortedRooms.findLast((room) =>
    isInside(position, room.bounds),
  );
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

    if (isOutside || isBlocked) return;

    const dx = next.x - position.x;
    const dy = next.y - position.y;
    if (dx === 0 && dy === 0) return;

    if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? "right" : "left");
    else setDirection(dy > 0 ? "down" : "up");

    // A longer way takes more time, so the speed stays the same
    setDuration(Math.max(150, (Math.hypot(dx, dy) / map.width) * 3000));
    setWalking(true);
    setPosition(next);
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
          autoFocus
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onClick={handleClick}
          className="relative w-full cursor-pointer outline-none"
          style={{
            aspectRatio: `${map.width} / ${map.height}`,
            backgroundColor: "#c9cbe6",
            backgroundImage: `${lines("#bbbddc", 0, 40)}, ${lines("#bbbddc", 90, 40)}`,
          }}
        >
          {sortedRooms.map((room, i) => (
            <div
              key={room.id}
              style={{
                ...boxStyle(room.bounds),
                ...ROOM_FLOORS[i % ROOM_FLOORS.length],
              }}
              // thick top border looks like a wall
              className={`absolute rounded-md border-x-[6px] border-t-[18px] border-b-[6px] border-[#5b5f85] shadow-[0_8px_16px_#00000040] ${
                currentRoom?.id === room.id ? "ring-4 ring-sky-400" : ""
              }`}
            >
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-[#2b2f55] px-3 py-0.5 text-xs font-semibold whitespace-nowrap text-white">
                {room.privacy === "private" ? "🔒 " : ""}
                {room.name}
              </span>
            </div>
          ))}

          {map.obstacles.map((box, i) => (
            <div
              key={i}
              style={boxStyle(box)}
              className="absolute rounded-sm border-t-8 border-[#8a8fb5] bg-[#5b5f85] shadow-md"
            />
          ))}

          {map.furniture.map((item, i) => (
            <div
              key={i}
              title={item.kind}
              // some items may come without a size
              style={boxStyle({ ...item, w: item.w ?? 1, h: item.h ?? 1 })}
              className="absolute"
            >
              <Furniture kind={item.kind} />
            </div>
          ))}

          {/* Me */}
          <div
            onTransitionEnd={() => setWalking(false)}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-3/4 ease-linear"
            style={{
              left: `${(position.x / map.width) * 100}%`,
              top: `${(position.y / map.height) * 100}%`,
              transitionProperty: "left, top",
              transitionDuration: `${duration}ms`,
            }}
          >
            <Avatar name={name} direction={direction} walking={walking} />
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
