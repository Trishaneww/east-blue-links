import { TimeSelect } from "@/components/time-select";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { DEFAULT_START_TIME, NO_END_TIME_VALUE } from "@/constants/events";
import type { PlanForm } from "@/lib/plan-form";
import { listEndTimeOptions, listStartTimeOptions } from "@/lib/time-options";

interface PlanTimeFieldsProps {
  form: PlanForm;
  update: (changes: Partial<PlanForm>) => void;
  onStartTimeChange: (startTime: string) => void;
}

export function PlanTimeFields({ form, update, onStartTimeChange }: PlanTimeFieldsProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <Label htmlFor="plan-all-day" className="text-sm font-medium text-ink">
          All day
        </Label>
        <Switch
          id="plan-all-day"
          checked={form.isAllDay}
          onCheckedChange={(isAllDay) => update({ isAllDay, startTime: isAllDay ? "" : DEFAULT_START_TIME, endTime: "" })}
        />
      </div>
      {!form.isAllDay && (
        <div className="grid grid-cols-2 gap-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="plan-start-time" className="text-sm font-medium text-ink">
              Starts
            </Label>
            <TimeSelect
              id="plan-start-time"
              value={form.startTime}
              options={listStartTimeOptions(form.startTime)}
              placeholder="Pick a time"
              onChange={onStartTimeChange}
            />
          </div>
          <div className="flex min-w-0 flex-col gap-1.5">
            <Label htmlFor="plan-end-time" className="text-sm font-medium text-ink">
              Ends <span className="font-normal text-ink-muted">(optional)</span>
            </Label>
            <TimeSelect
              id="plan-end-time"
              value={form.endTime}
              options={listEndTimeOptions(form.startTime, form.endTime)}
              placeholder="No end time"
              emptyOption={{ value: NO_END_TIME_VALUE, label: "No end time" }}
              onChange={(endTime) => update({ endTime: endTime === NO_END_TIME_VALUE ? "" : endTime })}
            />
          </div>
        </div>
      )}
    </div>
  );
}
