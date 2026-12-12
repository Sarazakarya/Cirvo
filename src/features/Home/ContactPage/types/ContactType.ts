export type ContactInfoKey = "email" | "phone" | "hours" | "office";

export type TeamSizeOption = "1-15" | "16-50" | "51-200" | "200+";

export interface ContactInfoItem {
  key: ContactInfoKey;
  valueKey?: string;
  staticValue?: string;
  href?: string;
}
