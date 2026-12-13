
import { useTranslations } from "next-intl";
import { contactInfoItems } from "../data/contact";
import ContactInfoCard from "./ContactInfoCard";


const ContactInfoList = () => {
  const t = useTranslations("contact");

  return (
    <div className="space-y-4 lg:col-span-5">
      {contactInfoItems.map((item) => (
        <ContactInfoCard
          key={item.key}
          item={item}
          label={t(`info.${item.key}.label`)}
          value={item.staticValue ?? t(item.valueKey!)}
        />
      ))}
    </div>
  );
};

export default ContactInfoList;
