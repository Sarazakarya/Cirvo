export type UploadStatus = "uploaded" | "uploading" | "retrying" | "failed" | "queued";

export interface Recording {
  id: string;
  title: string;
  date: string; // ISO, ex: "2026-12-01"
  host: string;
  durationMinutes: number;
  sizeMb: number;
  status: UploadStatus;
  progress?: number; // % (only when uploading / retrying)
  attempt?: number; // retrying: attempt 2 ...
  maxAttempts?: number; // ... of 5
  nextRetrySeconds?: number;
  driveUrl?: string; // only when uploaded
}

export interface DriveAccount {
  email: string;
  folder: string;
}
