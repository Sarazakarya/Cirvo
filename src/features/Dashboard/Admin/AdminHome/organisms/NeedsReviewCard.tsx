import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import type { AttendanceRecord } from "../api/overView";
import type { PendingRequest } from "../hooks/useOverView";

interface Props {
  records: AttendanceRecord[]; 
  requests: PendingRequest[]; 
}

const NeedsReviewCard = ({ records, requests }: Props) => {
  const t = useTranslations("dashboard.overview.cards");

  return (
    <Panel className="space-y-4">
      <h2 className="ds-text-primary font-bold">{t("review")}</h2>

      {records.length + requests.length === 0 && (
        <p className="ds-text-xs ds-text-secondary">{t("empty")}</p>
      )}

      <ul className="max-h-64 space-y-3 overflow-y-auto">
        {records.map((r) => (
          <li key={`${r.scheduled_session_id}-${r.membership.id}`}>
            <p className="ds-text-sm ds-text-primary">{r.membership.name}</p>
            <p className="ds-text-xs ds-text-secondary">
              {r.local_date} · {t("status.pending_review")}
            </p>
          </li>
        ))}

        {requests.map((r) => (
          <li key={r.id}>
            <p className="ds-text-sm ds-text-primary">
              {r.membership?.name} · {r.attendance?.local_date}
            </p>
            <p className="ds-text-xs ds-text-secondary">{r.reason}</p>
          </li>
        ))}
      </ul>
    </Panel>
  );
};

export default NeedsReviewCard;
