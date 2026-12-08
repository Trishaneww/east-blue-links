"use client";

import { useRef } from "react";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { TimeOption } from "@/lib/time-options";

interface TimeSelectProps {
  id: string;
  value: string;
  options: TimeOption[];
  placeholder: string;
  emptyOption?: { value: string; label: string };
  onChange: (value: string) => void;
}

export function TimeSelect({ id, value, options, placeholder, emptyOption, onChange }: TimeSelectProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  // A popper-positioned list opens at its top, so bring the picked time into view instead of 12:00 AM.
  function scrollToPickedTime(isOpen: boolean) {
    if (!isOpen) return;
    requestAnimationFrame(() => contentRef.current?.querySelector('[data-state="checked"]')?.scrollIntoView({ block: "center" }));
  }

  return (
    <Select value={value || emptyOption?.value || ""} onValueChange={onChange} onOpenChange={scrollToPickedTime}>
      <SelectTrigger id={id} className="w-full tabular-nums">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent ref={contentRef} position="popper" className="max-h-64">
        {emptyOption && <SelectItem value={emptyOption.value}>{emptyOption.label}</SelectItem>}
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value} className="tabular-nums">
            {option.label}
            {option.hint && <span className="text-ink-muted">{option.hint}</span>}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
