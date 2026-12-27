"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "next-intl";
import { TEAMS } from "../data/members";
import { InviteMembersValues, MemberRole } from "../types/member";
import Text from "@/shared/components/atoms/Text";

interface Props {
  onSubmit: (values: InviteMembersValues) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export default function InviteMembersForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: Props) {
  const t = useTranslations("dashboard.members.invite");

  const [phones, setPhones] = useState("");
  const [team, setTeam] = useState("Frontend");
  const [role, setRole] = useState<MemberRole>("student");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const phoneNumbers = phones
      .split(/[\n,;]+/)
      .map((phone) => phone.trim())
      .filter(Boolean);

    if (!phoneNumbers.length) return;

    onSubmit({
      phones: phoneNumbers,
      team,
      role,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-medium">{t("phoneLabel")}</label>

        <textarea
          value={phones}
          onChange={(event) => setPhones(event.target.value)}
          placeholder={t("phonePlaceholder")}
          rows={4}
          required
          disabled={isSubmitting}
          className="flex w-full rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-[#6254e7] focus:ring-2 focus:ring-[#6254e7]/15"
        />

        <Text size="xs" variant="secondary">
          {t("phoneHint")}
        </Text>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium">{t("team")}</label>

          <Select
            value={team}
            onValueChange={(value) => setTeam(value ?? "Frontend")}
            disabled={isSubmitting}
          >
            <SelectTrigger className="h-11 rounded-xl bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TEAMS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">{t("role")}</label>

          <Select
            value={role}
            onValueChange={(value) =>
              setRole((value ?? "student") as MemberRole)
            }
            disabled={isSubmitting}
          >
            <SelectTrigger className="h-11 rounded-xl bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="student">{t("student")}</SelectItem>
              <SelectItem value="mentor">{t("mentor")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          {t("cancel")}
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-white hover:opacity-90"
        >
          {t("send")}
        </Button>
      </div>
    </form>
  );
}
