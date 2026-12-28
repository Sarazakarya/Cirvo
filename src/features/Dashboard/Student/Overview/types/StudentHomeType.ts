export interface StudentRecordingItem {
  id: string;
  title: string;
  duration: string;
  href: string;
}

export type AttendanceDashboard = {
  attendance_rate?: number;
  times_late?: number;
  connected_seconds?: number;
  sessions_left?: number;
};


export type Session = {
  scheduled_session_id: string;
  schedule_name: string;
  local_date: string;
  starts_at: string;
  ends_at: string;
};

export type Rec = {
  id: string;
  room_name: string;
  duration_seconds: number | null;
  drive_url: string | null;
};

export type Chat = {
  kind: string;
  other: { name: string; role: string } | null;
  last_message: { body: string; created_at: string } | null;
};