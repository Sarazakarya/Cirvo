import { addDays, toYMD } from "@/shared/utils/data";

export const accessLinkData = {
  defaultValues: {
    expires: toYMD(addDays(new Date(), 7)),
    participantCap: 20,
    hostApproval: true,
    microphone: true,
    camera: true,
    screenShare: true,
    chat: true,
  },
};
