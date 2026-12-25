"use client";

import { Controller } from "react-hook-form";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { toYMD } from "@/shared/utils/data";
import useAccessLinkForm from "../hooks/useAccessLinkForm";
import {
  LINK_PERMISSIONS,
  LINK_ROOMS,
  LINK_TYPES,
} from "../data/virtualOffice";
import FieldAccess from "../atoms/FieldAccess";
import StepperInput from "../molecules/StepperInput";
import SwitchRow from "../molecules/SwitchRow";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orgId: string;
}

const AccessLinkDialog = ({ open, onOpenChange, orgId }: Props) => {
  const t = useTranslations("dashboard.virtualOffice.dialog");

  const {
    register,
    handleSubmit,
    control,
    errors,
    isSubmitting,
    createdLink,
    copied,
    submitError,
    onSubmit,
    copyLink,
  } = useAccessLinkForm(orgId);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {createdLink ? t("successTitle") : t("title")}
          </DialogTitle>

          <DialogDescription>
            {createdLink ? t("successDescription") : t("description")}
          </DialogDescription>
        </DialogHeader>

        {createdLink ? (
          <div className="space-y-4">
            <div className="flex gap-2">
              <Input readOnly dir="ltr" value={createdLink} className="h-10" />

              <Button type="button" variant="outline" onClick={copyLink}>
                {copied ? <Check /> : <Copy />}
                {copied ? t("copied") : t("copy")}
              </Button>
            </div>

            <DialogFooter>
              <Button onClick={() => onOpenChange(false)}>{t("done")}</Button>
            </DialogFooter>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <FieldAccess
                label={t("type")}
                htmlFor="type"
                error={errors.type?.message}
              >
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value ?? ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger id="type" className="h-10 w-full">
                        <SelectValue placeholder={t("typePlaceholder")} />
                      </SelectTrigger>

                      <SelectContent>
                        {LINK_TYPES.map((key) => (
                          <SelectItem key={key} value={key}>
                            {t(`types.${key}`)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </FieldAccess>

              <FieldAccess
                label={t("room")}
                htmlFor="room"
                error={errors.room?.message}
              >
                <Controller
                  name="room"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value ?? ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger id="room" className="h-10 w-full">
                        <SelectValue placeholder={t("roomPlaceholder")} />
                      </SelectTrigger>

                      <SelectContent>
                        {LINK_ROOMS.map((key) => (
                          <SelectItem key={key} value={key}>
                            {t(`rooms.${key}`)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </FieldAccess>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FieldAccess
                label={t("expires")}
                htmlFor="expires"
                error={errors.expires?.message}
              >
                <Input
                  id="expires"
                  type="date"
                  min={toYMD(new Date())}
                  className="h-10"
                  {...register("expires")}
                />
              </FieldAccess>

              <FieldAccess
                label={t("cap")}
                htmlFor="participantCap"
                error={errors.participantCap?.message}
              >
                <Controller
                  name="participantCap"
                  control={control}
                  render={({ field }) => (
                    <StepperInput
                      value={field.value}
                      onChange={field.onChange}
                      min={1}
                      max={100}
                      decreaseLabel={t("decrease")}
                      increaseLabel={t("increase")}
                    />
                  )}
                />
              </FieldAccess>
            </div>

            <div className="divide-y divide-border rounded-lg border border-border px-3">
              {LINK_PERMISSIONS.map((key) => (
                <Controller
                  key={key}
                  name={key}
                  control={control}
                  render={({ field }) => (
                    <SwitchRow
                      id={`permission-${key}`}
                      label={t(`permissions.${key}`)}
                      checked={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              ))}
            </div>

            {submitError && (
              <p className="text-sm text-destructive" role="alert">
                {t("error")}
              </p>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                {t("cancel")}
              </Button>

              <Button type="submit" variant="gradient" disabled={isSubmitting}>
                {isSubmitting ? t("creating") : t("create")}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AccessLinkDialog;
