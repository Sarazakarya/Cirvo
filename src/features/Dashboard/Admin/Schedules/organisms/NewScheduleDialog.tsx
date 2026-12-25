"use client";

import { Controller } from "react-hook-form";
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
import FieldAccess from "@/features/Dashboard/Admin/Virtual/atoms/FieldAccess";
import StepperInput from "@/features/Dashboard/Admin/Virtual/molecules/StepperInput";
import { TARGETS, TIMEZONES } from "../data/schedules";
import useNewScheduleForm from "../hooks/useNewScheduleForm";
import type { ScheduleValues } from "../schema/createScheduleSchema";
import { DAY_KEYS } from "../types/ScheduleType";
import DayCheckbox from "../molecules/DayCheckbox";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (values: ScheduleValues) => void | Promise<void>;
  timezone?: string;
}

const NewScheduleDialog = ({
  open,
  onOpenChange,
  onCreate,
  timezone,
}: Props) => {
  const t = useTranslations("dashboard.schedules");

  const { register, handleSubmit, control, errors, isSubmitting, onSubmit } =
    useNewScheduleForm(open, onCreate, timezone);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("dialog.title")}</DialogTitle>
          <DialogDescription>{t("dialog.description")}</DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4"
        >
          <FieldAccess
            label={t("dialog.target")}
            htmlFor="target"
            error={errors.target?.message}
          >
            <Controller
              name="target"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="target" className="h-10 w-full">
                    <SelectValue placeholder={t("dialog.targetPlaceholder")} />
                  </SelectTrigger>

                  <SelectContent>
                    {TARGETS.map(({ key }) => (
                      <SelectItem key={key} value={key}>
                        {t(`names.${key}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </FieldAccess>

          <div className="grid grid-cols-2 gap-3">
            <FieldAccess
              label={t("dialog.start")}
              htmlFor="start"
              error={errors.start?.message}
            >
              <Input
                id="start"
                type="time"
                className="h-10"
                {...register("start")}
              />
            </FieldAccess>

            <FieldAccess
              label={t("dialog.end")}
              htmlFor="end"
              error={errors.end?.message}
            >
              <Input
                id="end"
                type="time"
                className="h-10"
                {...register("end")}
              />
            </FieldAccess>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <FieldAccess
              label={t("dialog.grace")}
              htmlFor="grace"
              error={errors.grace?.message}
            >
              <Controller
                name="grace"
                control={control}
                render={({ field }) => (
                  <StepperInput
                    value={field.value}
                    onChange={field.onChange}
                    min={0}
                    max={60}
                    decreaseLabel={t("dialog.decrease")}
                    increaseLabel={t("dialog.increase")}
                  />
                )}
              />
            </FieldAccess>

            <FieldAccess
              label={t("dialog.timezone")}
              htmlFor="timezone"
              error={errors.timezone?.message}
            >
              <Controller
                name="timezone"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="timezone" className="h-10 w-full">
                      <SelectValue
                        placeholder={t("dialog.timezonePlaceholder")}
                      />
                    </SelectTrigger>

                    <SelectContent>
                      {TIMEZONES.map((zone) => (
                        <SelectItem key={zone} value={zone}>
                          {zone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </FieldAccess>
          </div>

          <fieldset className="space-y-2">
            <legend className="sr-only">{t("dialog.days")}</legend>

            <Controller
              name="days"
              control={control}
              render={({ field }) => (
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  {DAY_KEYS.map((day) => (
                    <DayCheckbox
                      key={day}
                      id={`day-${day}`}
                      label={t(`days.${day}`)}
                      checked={field.value.includes(day)}
                      onChange={(checked) =>
                        field.onChange(
                          checked
                            ? [...field.value, day]
                            : field.value.filter((item) => item !== day),
                        )
                      }
                    />
                  ))}
                </div>
              )}
            />

            {errors.days && (
              <p className="text-sm text-destructive">{errors.days.message}</p>
            )}
          </fieldset>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("dialog.cancel")}
            </Button>

            <Button type="submit" disabled={isSubmitting} variant="gradient">
              {isSubmitting ? t("dialog.creating") : t("dialog.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewScheduleDialog;
