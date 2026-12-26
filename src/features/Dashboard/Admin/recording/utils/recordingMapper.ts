import type {
  ApiRecording,
  Recording,
  UploadStatus,
} from "../types/RecordingType";

const toStatus = (r: ApiRecording): UploadStatus => {
  if (r.status === "failed") return "failed";

  const known = ["uploaded", "uploading", "retrying", "failed"];

  return known.includes(r.upload_status)
    ? (r.upload_status as UploadStatus)
    : "queued";
};

export const toRecording = (r: ApiRecording): Recording => ({
  id: r.id,
  title: r.room_name,
  date: r.started_at.slice(0, 10),
  host: r.started_by?.name ?? "—",
  durationMinutes: Math.round((r.duration_seconds ?? 0) / 60),
  sizeMb: Math.round((r.size_bytes ?? 0) / 1024 / 1024),
  status: toStatus(r),
  progress: r.upload_progress ?? 0,
  driveUrl: r.drive_url ?? undefined,
});
