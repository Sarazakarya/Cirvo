"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Loader2 } from "lucide-react";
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
import type {
  AccessLinkType,
  CreateAccessLinkValues,
} from "../types/ccessLink.types";

interface Props {
  open: boolean;
  rooms: { id: string; name: string }[];
  isCreating: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (values: CreateAccessLinkValues) => void;
}

const CreateAccessLinkDialog = ({
  open,
  rooms,
  isCreating,
  onOpenChange,
  onCreate,
}: Props) => {
  const t = useTranslations("dashboard.accessLinks");

  const [type, setType] = useState<AccessLinkType>("publicGuest");
  const [destination, setDestination] = useState("");
  const [expires, setExpires] = useState("7days");

  const expiryOptions =
    type === "privateSpace"
      ? ["never", "15minutes", "1day", "7days"]
      : ["15minutes", "1day", "7days"];

  const handleCreate = () => {
    if (!destination || isCreating) return;

    onCreate({
      type,
      destination,
      expires,
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!isCreating) onOpenChange(value);
      }}
    >
      <DialogContent className="rounded-2xl sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {t("createDialog.title")}
          </DialogTitle>

          <DialogDescription>{t("createDialog.description")}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Text size="sm">{t("createDialog.destination")}</Text>

            <Select
              value={destination}
              onValueChange={(value) => setDestination(value ?? "")}
              disabled={isCreating}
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
              disabled={isCreating}
              onValueChange={(value) => {
                if (!value) return;

                setType(value as AccessLinkType);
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
            <Text size="sm">{t("createDialog.expiration")}</Text>

            <Select
              value={expires}
              disabled={isCreating}
              onValueChange={(value) => {
                if (value) setExpires(value);
              }}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {expiryOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {t(`expiration.${option}`)}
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
            disabled={isCreating}
            onClick={() => onOpenChange(false)}
          >
            {t("createDialog.cancel")}
          </Button>

          <Button
            type="button"
            disabled={!destination || isCreating}
            onClick={handleCreate}
            className="gap-2"
          >
            {isCreating && <Loader2 className="size-4 animate-spin" />}

            {isCreating ? t("createDialog.creating") : t("createDialog.submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateAccessLinkDialog;
