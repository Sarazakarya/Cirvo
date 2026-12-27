import apiClient from "@/services/ApiClient";

export type ContactPayload = {
  name: string;
  organization: string;
  email: string;
  phone: string | null;
  team_size: string;
  message: string;
  locale: "en" | "ar";
};

export const postContact = (data: ContactPayload) =>
  apiClient.post("/contact", data);
