import type { DriveAccount, Recording } from "../types/RecordingType";

export const COLUMNS = ["recording", "host", "duration", "size", "upload"];

export const DRIVE_ACCOUNT: DriveAccount = {
  email: "ops@masar.academy",
  folder: "Cirvo Recordings / Masar Bootcamp / 2026 / 12",
};

const DRIVE_URL = "https://drive.google.com";

// Fake data until the API is ready
export const INITIAL_RECORDINGS: Recording[] = [
  {
    id: "1",
    title: "Frontend stand-up",
    date: "2026-12-01",
    host: "Omar Haddad",
    durationMinutes: 48,
    sizeMb: 612,
    status: "uploaded",
    driveUrl: DRIVE_URL,
  },
  {
    id: "2",
    title: "Design critique",
    date: "2026-12-01",
    host: "Layla Mansour",
    durationMinutes: 72,
    sizeMb: 1100,
    status: "uploading",
    progress: 84,
  },
  {
    id: "3",
    title: "Backend office hours",
    date: "2026-12-01",
    host: "Hany Fathy",
    durationMinutes: 58,
    sizeMb: 720,
    status: "retrying",
    progress: 20,
    attempt: 2,
    maxAttempts: 5,
    nextRetrySeconds: 30,
  },
  {
    id: "4",
    title: "Evening track Q&A",
    date: "2026-12-01",
    host: "Omar Haddad",
    durationMinutes: 90,
    sizeMb: 1400,
    status: "failed",
  },
  {
    id: "5",
    title: "UX/UI studio",
    date: "2026-12-01",
    host: "Layla Mansour",
    durationMinutes: 125,
    sizeMb: 2000,
    status: "uploaded",
    driveUrl: DRIVE_URL,
  },
  {
    id: "6",
    title: "Mentors meeting",
    date: "2026-12-01",
    host: "Hany Fathy",
    durationMinutes: 25,
    sizeMb: 310,
    status: "queued",
  },
];
