"use client";
// members/molecules/AddMemberDialog.tsx
import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import apiClient from "@/services/ApiClient";
import { useAlert } from "@/shared/hooks/useAlert";
import { useApiMutation } from "@/shared/hooks/useApiMutation";
import { useApiQuery } from "@/shared/hooks/useApiQuery";
import { inviteMember } from "../api/members";

type Role = "student" | "mentor";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AddMemberDialog({ open, onClose }: Props) {
  const t = useTranslations("dashboard.members.add");
  const { showAlert } = useAlert();
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState<Role>("student");

  const me = useApiQuery({
    queryKey: ["account"],
    queryFn: () =>
      apiClient.get<{
        data: { memberships: { organization: { id: string } }[] };
      }>("/me"),
  });
  const orgId = me.data?.data.memberships[0]?.organization.id;

  const add = useApiMutation<void, unknown>({
    mutationFn: () =>
      inviteMember(orgId!, { name: name.trim(), phone: phone.trim(), role }),
    options: {
      onSuccess: () => {
        showAlert("success", t("success"));
        void queryClient.invalidateQueries({ queryKey: ["members", orgId] });
        setName("");
        setPhone("");
        onClose();
      },
      onError: (error) =>
        showAlert(
          "error",
          (isAxiosError(error) && error.response?.data?.message) || t("error"),
        ),
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    add.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block space-y-1 text-sm font-medium">
            {t("name")}
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={120}
              required
            />
          </label>

          <label className="block space-y-1 text-sm font-medium">
            {t("phone")}
            <Input
              type="tel"
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+201000000000"
              pattern="\+[1-9][0-9]{7,14}"
              required
            />
          </label>

          <label className="block space-y-1 text-sm font-medium">
            {t("role")}
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="h-10 w-full rounded-lg border border-border bg-background px-3"
            >
              <option value="student">{t("student")}</option>
              <option value="mentor">{t("mentor")}</option>
            </select>
          </label>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              {t("cancel")}
            </Button>
            <Button
              type="submit"
              variant="gradient"
              disabled={!orgId || add.isPending}
            >
              {t("submit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
