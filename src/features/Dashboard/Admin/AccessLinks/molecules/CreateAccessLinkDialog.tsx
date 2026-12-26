"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Text from "@/shared/components/atoms/Text";
import {
  AccessLinkType,
  CreateAccessLinkValues,
} from "../types/ccessLink.types";

interface Props {
  open: boolean;
  rooms: { id: string; name: string }[];
  onOpenChange: (open: boolean) => void;
  onCreate: (values: CreateAccessLinkValues) => void;
}

const CreateAccessLinkDialog = ({
  open,
  rooms,
  onOpenChange,
  onCreate,
}: Props) => {
  const t = useTranslations("dashboard.accessLinks");
  const [type, setType] = useState<AccessLinkType>("publicGuest");
  const [destination, setDestination] = useState("");
  const [expires, setExpires] = useState("7days");

  const expiryOptions = ["7days", "1day", "15minutes"];
  if (type === "privateSpace") expiryOptions.unshift("never");

  const handleCreate = () => {
    if (!destination) return;
    onCreate({ type, destination, expires });
    setType("publicGuest");
    setDestination("");
    setExpires("7days");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {t("createDialog.title")}
          </DialogTitle>
          <DialogDescription>{t("createDialog.description")}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Text size="sm" variant="black">
              {t("createDialog.destination")}
            </Text>
            <Select
              value={destination}
              onValueChange={(v) => setDestination(v ?? "")}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue
                  placeholder={t("createDialog.destinationPlaceholder")}
                />
              </SelectTrigger>
              <SelectContent>
                {rooms.map((room) => (
                  <SelectItem key={room.id} value={room.id}>
                    {room.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Text size="sm">{t("createDialog.type")}</Text>
            <Select
              value={type}
              onValueChange={(v) => {
                if (!v) return;
                setType(v as AccessLinkType);
                setExpires("7days");
              }}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder={t("createDialog.typePlaceholder")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="publicGuest">
                  {t("types.publicGuest")}
                </SelectItem>
                <SelectItem value="privateSpace">
                  {t("types.privateSpace")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Text size="sm" variant="black">
              {t("createDialog.expiration")}
            </Text>
            <Select value={expires} onValueChange={(v) => v && setExpires(v)}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {expiryOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {`${option}`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            {t("createDialog.cancel")}
          </Button>
          <Button type="button" disabled={!destination} onClick={handleCreate}>
            {t("createDialog.submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateAccessLinkDialog;
