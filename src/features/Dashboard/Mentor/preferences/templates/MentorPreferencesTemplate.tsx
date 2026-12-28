"use client";

import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { ErrorState } from "@/core/ui-states";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { getOrganization } from "@/features/Dashboard/Admin/preferences/api/preferences";
import AccountPreferencesSkeleton from "@/features/Dashboard/Admin/preferences/molecules/AccountPreferencesSkeleton";
import TwoStepCard from "../organisms/TwoStepCard";
import RulesCard from "../organisms/RulesCard";
import SessionsCard from "../organisms/SessionsCard";
import MyDataCard from "../organisms/MyDataCard";

const MentorPreferencesTemplate = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.mentorPreferences");

  const organization = useApiQuery({
    queryKey: ["organization", orgId],
    queryFn: () => getOrganization(orgId),
  });

  if (organization.isPending) return <AccountPreferencesSkeleton />;

  const org = organization.data?.data;
  if (!org) {
    return <ErrorState onRetry={() => void organization.refetch()} />;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Title as="h1" size="2xl" variant="primary">
          {t("title")}
        </Title>
        <Text size="xs" variant="secondary">
          {t("subtitle")}
        </Text>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <TwoStepCard required={org.rules.two_factor_required} />
        <RulesCard org={org} />
        <SessionsCard />
        <MyDataCard />
      </div>
    </div>
  );
};

export default MentorPreferencesTemplate;
