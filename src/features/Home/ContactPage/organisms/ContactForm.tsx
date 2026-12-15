"use client";

import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import Title from "@/shared/components/atoms/Title";
import Text from "@/shared/components/atoms/Text";

import ContactFormField from "../molecules/ContactFormField";
import ContactPhoneField from "../molecules/ContactPhoneField";
import ContactTeamSizeField from "../molecules/ContactTeamSizeField";
import ContactMessageField from "../molecules/ContactMessageField";
import useContactForm from "../hooks/useContactForm";

const ContactForm = () => {
  const t = useTranslations("contact");

  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    errors,
    isSubmitting,
    isSubmitSuccessful,
    onSubmit,
  } = useContactForm();

  return (
    <div className="ds-bg-card border-border rounded-3xl border p-6 shadow-xs sm:p-8">
      <Title as="h2" size="lg">
        {t("form.heading")}
      </Title>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-6 space-y-4"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ContactFormField
            id="contact-name"
            label={t("form.nameLabel")}
            placeholder={t("form.namePlaceholder")}
            error={errors.name?.message}
            registration={register("name")}
          />

          <ContactFormField
            id="contact-org"
            label={t("form.organizationLabel")}
            placeholder={t("form.organizationPlaceholder")}
            error={errors.organization?.message}
            registration={register("organization")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ContactPhoneField
            control={control}
            label={t("form.phoneLabel")}
            error={errors.phone}
          />

          <ContactFormField
            id="contact-email"
            type="email"
            label={t("form.emailLabel")}
            placeholder={t("form.emailPlaceholder")}
            error={errors.email?.message}
            registration={register("email")}
          />
        </div>

        <ContactTeamSizeField
          value={watch("teamSize")}
          onChange={(value) =>
            setValue("teamSize", value, {
              shouldValidate: true,
              shouldDirty: true,
            })
          }
          label={t("form.teamSizeLabel")}
          error={errors.teamSize?.message}
          translate={(key) => t(`form.${key}`)}
        />

        <ContactMessageField
          label={t("form.messageLabel")}
          placeholder={t("form.messagePlaceholder")}
          error={errors.message?.message}
          registration={register("message")}
        />

        {isSubmitSuccessful && (
          <div className="ds-bg-success-soft rounded-lg px-3.5 py-2.5">
            <Text size="xs" variant="green">
              {t("form.successMessage")}
            </Text>
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 h-10 w-full rounded-xl bg-linear-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-xs font-semibold text-white shadow-xs hover:opacity-90"
        >
          {isSubmitting ? t("form.submitting") : t("form.submit")}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
