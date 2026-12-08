"use client";

import { parseISO } from "date-fns";
import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CALENDAR_END_DATE, CALENDAR_START_DATE } from "@/constants/calendar";
import { formatIsoDate, formatWeekdayMonthDay } from "@/lib/formatters";

interface DateFieldProps {
  id: string;
  label: string;
  icon?: ReactNode;
  value: string;
  minDate?: string;
  onChange: (isoDate: string) => void;
}

export function DateField({ id, label, icon, value, minDate = CALENDAR_START_DATE, onChange }: DateFieldProps) {
  const [isOpen, setIsOpen] = useState(false);

  function selectDate(date: Date | undefined) {
    if (!date) return;
    onChange(formatIsoDate(date));
    setIsOpen(false);
  }

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </Label>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button id={id} variant="outline" size="lg" className="w-full justify-between px-3 text-base font-normal tabular-nums md:text-sm">
            <span className="flex items-center gap-2">
              {icon}
              {formatWeekdayMonthDay(value)}
            </span>
            <ChevronDown className="text-ink-muted" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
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
    </div>
  );
}
