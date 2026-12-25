import Link from "next/link";
import { useTranslations } from "next-intl";
import Panel from "../atoms/Panel";
import PanelHeader from "../molecules/PanelHeader";
import { REVIEW_ITEMS } from "../data/adminOverview";
import ReviewItem from "../molecules/ReviewItem";

const CHIP_VARIANT = {
  pending: "info",
  partial: "purple",
  late: "warning",
  absent: "danger",
} as const;

const NeedsReviewCard = () => {
  const t = useTranslations("dashboard.overview.review");
  const tp = useTranslations("dashboard.people");

  return (
    <Panel className="space-y-5">
      <PanelHeader
        title={t("title")}
        action={
          <Link
            href="/admin/today-attendance"
            className="ds-text-xs ds-text-brand font-medium hover:underline"
          >
            {t("openAll")}
          </Link>
        }
      />

      <div className="max-h-64 overflow-y-auto pe-2">
        <ul className="space-y-5">
          {REVIEW_ITEMS.map((item) => (
            <ReviewItem
              key={item.person}
              name={tp(`${item.person}.name`)}
              initials={tp(`${item.person}.initials`)}
              colorClass={item.color}
              chipLabel={t(`chips.${item.chip}`)}
              chipVariant={CHIP_VARIANT[item.chip]}
              detail={t(`details.${item.person}`)}
            />
          ))}
        </ul>
      </div>
    </Panel>
  );
};

export default NeedsReviewCard;
