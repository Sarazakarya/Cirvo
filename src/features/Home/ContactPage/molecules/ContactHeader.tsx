import { useTranslations } from "next-intl";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

const ContactHeader = () => {
  const t = useTranslations("contact");

  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="ds-bg-brand-soft ds-text-brand inline-block rounded-full px-3.5 py-1 text-xs font-medium">
        {t("badge")}
      </span>

      <Title
        as="h1"
        size="3xl"
        className="mt-4 tracking-tight sm:text-4xl md:text-5xl"
      >
        {t("title")}
      </Title>

      <Text size="sm" className="mt-3">
        {t("subtitle")}
      </Text>
    </div>
  );
};

export default ContactHeader;
