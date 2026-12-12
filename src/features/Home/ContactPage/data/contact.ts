import { ContactInfoItem, TeamSizeOption } from "../types/ContactType";

export const teamSizeOptions: TeamSizeOption[] = [
  "1-15",
  "16-50",
  "51-200",
  "200+",
];

export const contactInfoItems: ContactInfoItem[] = [
  {
    key: "email",
    staticValue: "hello@cirvo.app",
    href: "mailto:hello@cirvo.app",
  },
  {
    key: "phone",
    staticValue: "+20 10 0000 1234",
    href: "tel:+201000001234",
  },
  {
    key: "hours",
    valueKey: "info.hours.value",
  },
  {
    key: "office",
    valueKey: "info.office.value",
  },
];
