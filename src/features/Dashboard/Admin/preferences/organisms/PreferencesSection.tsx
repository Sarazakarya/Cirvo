"use client";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";
import { usePreferencesForm } from "../hooks/usePreferencesForm";
import AttendancePolicyCard from "../molecules/AttendancePolicyCard";
import AppearanceSecurityCard from "../molecules/AppearanceSecurityCard";
import DangerZoneCard from "../molecules/DangerZoneCard";
import PreferencesSectionSkeleton from "../molecules/PreferencesSectionSkeleton";
import { ErrorState } from "@/core/ui-states";

const PreferencesSection = ({ orgId }: { orgId: string }) => {
  const t = useTranslations("dashboard.preferences");
  const {
    register,
    control,
    errors,
    isSubmitting,
    savedNotice,
    onSubmit,
    isPending,
    isError,
    refetch,
  } = usePreferencesForm(orgId);

  if (isPending) return <PreferencesSectionSkeleton />;
  if (isError) return <ErrorState onRetry={() => void refetch()} />;

  return (
    <form onSubmit={onSubmit} noValidate className=" space-y-6 ">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Title as="h1" size="2xl" variant="primary">
            {t("title")}
          </Title>

          <Text size="xs" variant="secondary" className="mt-1">
            {t("subtitle")}
          </Text>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9 w-fit rounded-lg bg-gradient-to-r from-[#6254e7] to-[#3b82f6] px-4 text-xs font-semibold text-white shadow-xs hover:opacity-95"
        >
          {isSubmitting ? t("saving") : t("saveChange")}
        </Button>
      </div>

      {savedNotice && (
        <Text
          size="xs"
          variant="green"
          className="rounded-xl bg-[#e8f8f0] px-4 py-2.5 font-medium"
        >
          {t("savedMessage")}
        </Text>
      )}

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <AttendancePolicyCard
          register={register}
          control={control}
          errors={errors}
        />

        <AppearanceSecurityCard control={control} />
      </div>

      <DangerZoneCard />
    </form>
  );
};

export default PreferencesSection;
