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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AccessLinkType,
  CreateAccessLinkValues,
} from "../types/ccessLink.types";
import Text from "@/shared/components/atoms/Text";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (values: CreateAccessLinkValues) => void;
}

const CreateAccessLinkDialog = ({ open, onOpenChange, onCreate }: Props) => {
  const t = useTranslations("dashboard.accessLinks");

  const [type, setType] = useState<AccessLinkType>("publicGuest");
  const [destination, setDestination] = useState("");
  const [expires, setExpires] = useState("dec8");

  const handleCreate = () => {
    if (!destination.trim()) return;

    onCreate({
      type,
      destination: destination.trim(),
      expires,
    });

    setType("publicGuest");
    setDestination("");
    setExpires("dec8");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] rounded-2xl sm:max-w-[460px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            {t("createDialog.title")}
          </DialogTitle>

          <DialogDescription>{t("createDialog.description")}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Text size="sm" variant="black">
              {t("createDialog.destination")}
            </Text>

            <Input
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              placeholder={t("createDialog.destinationPlaceholder")}
              className="h-10 bg-white focus-visible:border-[#6254e7] focus-visible:ring-[#6254e7]/20"
            />
          </div>

          <div className="space-y-2">
            <Text size="sm" variant="black">
              {t("createDialog.type")}
            </Text>

            <Select
              value={type}
              onValueChange={(value) => {
                if (value) setType(value as AccessLinkType);
              }}
            >
              <SelectTrigger className="h-10 bg-white">
                <SelectValue placeholder={t("createDialog.typePlaceholder")} />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="privateSpace">
                  {t("types.privateSpace")}
                </SelectItem>
                <SelectItem value="publicGuest">
                  {t("types.publicGuest")}
                </SelectItem>
                <SelectItem value="memberInvite">
                  {t("types.memberInvite")}
                </SelectItem>
                <SelectItem value="passwordless">
                  {t("types.passwordless")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Text size="sm" variant="black">
              {t("createDialog.expiration")}
            </Text>

            <Select
              value={expires}
              onValueChange={(value) => {
                if (value) setExpires(value);
              }}
            >
              <SelectTrigger className="h-10 bg-white">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="never">{t("expiry.never")}</SelectItem>
                <SelectItem value="dec8">{t("expiry.dec8")}</SelectItem>
                <SelectItem value="dec5">{t("expiry.dec5")}</SelectItem>
                <SelectItem value="15minutes">
                  {t("expiry.15minutes")}
                </SelectItem>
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

          <Button
            type="button"
            disabled={!destination.trim()}
            onClick={handleCreate}
            className="bg-gradient-to-r from-[#7E68FF] via-[#1AA5D3] to-[#2F8BFF] text-white hover:opacity-90"
          >
            {t("createDialog.submit")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default CreateAccessLinkDialog;
