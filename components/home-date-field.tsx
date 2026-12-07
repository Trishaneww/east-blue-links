"use client";

import { parseISO } from "date-fns";
import { CalendarDays, type LucideIcon } from "lucide-react";
import { useState } from "react";

import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CALENDAR_END_DATE, CALENDAR_START_DATE } from "@/constants/calendar";
import { formatIsoDate, formatWeekdayMonthDay } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface HomeDateFieldProps {
  label: string;
  icon: LucideIcon;
  iconClassName: string;
  value: string;
  minDate?: string;
  onChange: (isoDate: string) => void;
}

export function HomeDateField({ label, icon: Icon, iconClassName, value, minDate = CALENDAR_START_DATE, onChange }: HomeDateFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  function selectDate(date: Date | undefined) {
    if (!date) return;
    onChange(formatIsoDate(date));
    setIsOpen(false);
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center gap-3.5 rounded-xl border border-border px-3.5 py-3 text-left hover:bg-panel"
        >
          <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-[10px]", iconClassName)}>
            <Icon className="size-5" strokeWidth={1.7} />
          </span>
          <span className="grow">
            <span className="block text-caption font-medium text-ink-muted">{label}</span>
            <span className="mt-0.5 block text-subtitle font-medium text-ink">{formatWeekdayMonthDay(value)}</span>
          </span>
          <CalendarDays className="size-[18px] text-ink-muted" strokeWidth={1.8} />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={parseISO(value)}
          defaultMonth={parseISO(value)}
          onSelect={selectDate}
          startMonth={parseISO(CALENDAR_START_DATE)}
          endMonth={parseISO(CALENDAR_END_DATE)}
          disabled={[{ before: parseISO(minDate) }, { after: parseISO(CALENDAR_END_DATE) }]}
        />
      </PopoverContent>
    </Popover>
  );
}
