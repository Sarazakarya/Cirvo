import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import Panel from "@/features/Dashboard/Admin/AdminHome/atoms/Panel";
import { FOLLOW_UP_VARIANT, FOLLOW_UPS } from "../data/mentorHome";
import { formatDate } from "@/shared/utils/formatDate";
import FollowUpItem from "./FollowUpItem";
import StatusChip from "@/features/Home/HomePage/atoms/StatusChip";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const FollowUpList = () => {
  const t = useTranslations("dashboard.mentorHome.followUp");
  const tp = useTranslations("dashboard.people");
  const locale = useLocale();

  return (
    <Panel className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Title as="h3" size="sm" variant="primary" className="font-semibold">
          {t("title")}
        </Title>

        <Link
          href="/mentor/student-attendance"
          className="ds-text-xs ds-text-brand font-medium hover:underline"
        >
          {t("viewAll")}
        </Link>
      </div>

      <ul>
        {FOLLOW_UPS.map((item) => {
          const values = { ...item.detailValues };

          if (typeof values.date === "string") {
            values.date = formatDate(`${values.date}T00:00:00`, locale, {
              month: "short",
              day: "numeric",
            });
          }

          return (
            <FollowUpItem
              key={item.id}
              name={tp(`${item.person}.name`)}
              initials={tp(`${item.person}.initials`)}
              colorClass={item.colorClass}
              detail={t(`details.${item.detail}`, values)}
              chip={
                <StatusChip variant={FOLLOW_UP_VARIANT[item.chip]}>
                  {t(`chips.${item.chip}`)}
                </StatusChip>
              }
            />
          );
        })}
      </ul>
    </Panel>
  );
};

export default FollowUpList;
