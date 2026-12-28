"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy, Link2 } from "lucide-react";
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

interface Props {
  url: string | null;
  onClose: () => void;
}

const AccessLinkCreatedDialog = ({ url, onClose }: Props) => {
  const t = useTranslations("dashboard.accessLinks");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!url) return;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleClose = () => {
    setCopied(false);
    onClose();
  };

  return (
    <Dialog
      open={Boolean(url)}
      onOpenChange={(value) => {
        if (!value) handleClose();
      }}
    >
      <DialogContent className="rounded-2xl sm:max-w-[460px]">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Link2 className="size-6" />
          </div>

          <DialogTitle className="text-xl font-bold">
            {t("createdDialog.title")}
          </DialogTitle>

          <DialogDescription>
            {t("createdDialog.description")}
          </DialogDescription>
        </DialogHeader>

        <Input value={url ?? ""} readOnly className="h-11 bg-muted" />

        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={handleClose}>
            {t("createdDialog.close")}
          </Button>

          <Button
            type="button"
            onClick={handleCopy}
            disabled={!url}
            className="gap-2"
          >
            {copied ? (
              <>
                <Check className="size-4" />
                {t("createdDialog.copied")}
              </>
            ) : (
              <>
                <Copy className="size-4" />
                {t("createdDialog.copy")}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AccessLinkCreatedDialog;
