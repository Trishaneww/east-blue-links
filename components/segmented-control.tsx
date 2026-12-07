import type { LucideIcon } from "lucide-react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

interface SegmentedControlProps<Value extends string> {
  label: string;
  value: Value;
  options: { value: Value; label: string; icon?: LucideIcon }[];
  onChange: (value: Value) => void;
}

export function SegmentedControl<Value extends string>({ label, value, options, onChange }: SegmentedControlProps<Value>) {
  return (
    <ToggleGroup
      type="single"
      spacing={1}
      value={value}
      onValueChange={(nextValue) => nextValue && onChange(nextValue as Value)}
      aria-label={label}
      className="w-full rounded-lg bg-muted p-[3px]"
    >
      {options.map((option) => (
        <ToggleGroupItem
          key={option.value}
          value={option.value}
          className="h-[30px] grow rounded-md text-ink-secondary hover:bg-transparent hover:text-ink data-[state=on]:bg-background data-[state=on]:text-ink data-[state=on]:shadow-[0_1px_2px_rgba(15,23,42,0.08),0_0_0_1px_rgba(15,23,42,0.06)]"
        >
          {option.icon && <option.icon strokeWidth={1.8} />}
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
