import { AccessLink } from "../types/ccessLink.types";

export const INITIAL_ACCESS_LINKS: AccessLink[] = [
  {
    id: "1",
    url: "cirvo.app/w/masar-hq",
    type: "privateSpace",
    destination: "Masar HQ",
    expires: "never",
    usage: "—",
    status: "active",
  },
  {
    id: "2",
    url: "cirvo.app/g/open-day",
    type: "publicGuest",
    destination: "Guest booth",
    expires: "dec8",
    usage: "7 / 20",
    status: "active",
  },
  {
    id: "3",
    url: "cirvo.app/i/8f2k...",
    type: "memberInvite",
    destination: "Backend team",
    expires: "dec5",
    usage: "0 / 1",
    status: "active",
  },
  {
    id: "4",
    url: "cirvo.app/p/x91...",
    type: "passwordless",
    destination: "Studio A",
    expires: "15minutes",
    usage: "1 / 1",
    status: "used",
  },
  {
    id: "5",
    url: "cirvo.app/g/nov-demo",
    type: "publicGuest",
    destination: "Reception",
    expires: "nov28",
    usage: "20 / 20",
    status: "expired",
  },
];
