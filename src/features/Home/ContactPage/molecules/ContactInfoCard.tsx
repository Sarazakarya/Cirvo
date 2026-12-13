import { Clock, Globe, Mail, Phone } from "lucide-react";
import Text from "@/shared/components/atoms/Text";
import { ContactInfoItem } from "../types/ContactType";


const infoIconMap = {
  email: Mail,
  phone: Phone,
  hours: Clock,
  office: Globe,
} as const;

interface Props {
  item: ContactInfoItem;
  label: string;
  value: string;
}

const ContactInfoCard = ({ item, label, value }: Props) => {
  const Icon = infoIconMap[item.key];

  const content = (
    <div className="ds-bg-card border-border hover:border-primary/40 flex items-center gap-4 rounded-2xl border p-4 shadow-xs transition">
      <div className="ds-bg-blue-soft ds-text-info flex size-10 shrink-0 items-center justify-center rounded-xl">
        <Icon className="size-4" />
      </div>

      <div className="min-w-0">
        <Text size="xs" variant="secondary">
          {label}
        </Text>

        <Text
          size="sm"
          variant="primary"
          className="mt-0.5 truncate font-semibold rtl:text-right"
        >
          {value}
        </Text>
      </div>
    </div>
  );

  return item.href ? (
    <a href={item.href} className="block">
      {content}
    </a>
  ) : (
    content
  );
};

export default ContactInfoCard;
