"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface Props {
  defaultName: string;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: (folderName: string) => void;
}

const ConnectDriveDialog = ({
  defaultName,
  isSubmitting,
  onClose,
  onConfirm,
}: Props) => {
  const [name, setName] = useState(defaultName);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) onConfirm(name.trim());
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Google Drive</DialogTitle>
          <DialogDescription>
            You will sign in with Google. The app can only see files it creates,
            inside a new folder with this name.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <label className="block space-y-1.5 text-sm font-medium">
            Folder name
            <Input
              value={name}
              maxLength={120}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!name.trim() || isSubmitting}>
              Continue to Google
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ConnectDriveDialog;
