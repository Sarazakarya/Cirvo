import { getSeoMetadata } from "@/core/seo/getSeoMetadata";
import TodayAttendanceTemplate from "@/features/Dashboard/(Admin)/attendancePage/templates/TodayAttendanceTemplate";

export const metadata = getSeoMetadata({
  title: "attendance · Cirvo",
});
export default function AdminTodayAttendancePage() {
  return <TodayAttendanceTemplate />;
}
