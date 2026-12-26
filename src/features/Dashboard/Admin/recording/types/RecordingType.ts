export type UploadStatus =
  | "uploaded"
  | "uploading"
  | "retrying"
  | "failed"
  | "queued";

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

export type ApiRecording = {
  id: string;
  room_name: string;
  started_by: { name: string } | null;
  status: "recording" | "ready" | "failed";
  upload_status: string;
  upload_progress: number | null;
  started_at: string;
  duration_seconds: number | null;
  size_bytes: number | null;
  drive_url: string | null;
  last_error: string | null;
};

export type ApiDrive = {
  state: string;
  account_email: string | null;
  folder_name: string | null;
  folder_url: string | null;
};
