"use client";

import { useMemo, useState } from "react";
import { INITIAL_ACCESS_LINKS } from "../data/accessLinks.data";
import {
  AccessLink,
  AccessLinkStatus,
  CreateAccessLinkValues,
} from "../types/ccessLink.types";

export const useAccessLinks = () => {
  const [links, setLinks] = useState<AccessLink[]>(INITIAL_ACCESS_LINKS);

  const stats = useMemo(
    () => ({
      active: links.filter((link) => link.status === "active").length,
      guests: 27,
      revoked: 4 + links.filter((link) => link.status === "revoked").length,
    }),
    [links],
  );

  const revokeLink = (id: string) => {
    setLinks((prev) =>
      prev.map((link) =>
        link.id === id
          ? { ...link, status: "revoked" as AccessLinkStatus }
          : link,
      ),
    );
  };

  const createLink = (values: CreateAccessLinkValues) => {
    const id = Date.now().toString();

    const newLink: AccessLink = {
      id,
      url: `cirvo.app/g/${id.slice(-6)}`,
      type: values.type,
      destination: values.destination,
      expires: values.expires,
      usage: values.type === "memberInvite" ? "0 / 1" : "0 / 20",
      status: "active",
    };

    setLinks((prev) => [newLink, ...prev]);
  };

  return {
    links,
    stats,
    revokeLink,
    createLink,
  };
};
