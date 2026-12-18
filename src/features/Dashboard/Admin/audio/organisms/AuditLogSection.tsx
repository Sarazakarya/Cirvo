"use client";

import { useTranslations } from "next-intl";

import { Card, CardContent } from "@/components/ui/card";

import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import { auditLogsList } from "../data/auditLogs";
import AuditLogTimelineItem from "../molecules/AuditLogTimelineItem";

const AuditLogSection = () => {
  const t = useTranslations("dashboard.auditLog");

  return (
    <section className=" space-y-6 ">
      <div>
        <Title as="h1" size="2xl" variant="primary">
          {t("title")}
        </Title>

        <Text size="xs" variant="secondary" className="mt-1">
          {t("subtitle")}
        </Text>
      </div>

      <Card className="ds-bg-card rounded-2xl border-border shadow-xs">
        <CardContent className="p-6 sm:p-7">
          {auditLogsList.map((item, index) => (
            <AuditLogTimelineItem
              key={item.id}
              item={item}
              isLast={index === auditLogsList.length - 1}
            />
          ))}
        </CardContent>
      </Card>
    </section>
  );
};

export default AuditLogSection;
