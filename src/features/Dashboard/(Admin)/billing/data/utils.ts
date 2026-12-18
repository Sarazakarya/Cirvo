import { InvoiceStatus } from "../types/BillingType";

export const statusStyleMap: Record<InvoiceStatus, string> = {
  trial: "bg-[#edf5ff] text-[#3988e8]",
  paid: "bg-[#e8f8f0] text-[#16a36a]",
};
