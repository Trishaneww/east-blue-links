import { listCountdownPills } from '@/lib/countdowns';
import { cn } from '@/lib/utils';

interface CountdownPillsProps {
  todayIsoDate: string;
  includesCalendarEnd: boolean;
  className?: string;
}

export function CountdownPills({
  todayIsoDate,
  includesCalendarEnd,
  className,
}: CountdownPillsProps) {
  const countdownPills = listCountdownPills(todayIsoDate, { includesCalendarEnd });
  if (countdownPills.length === 0) return null;

  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {countdownPills.map(({ countdown, value }) => {
        const Icon = countdown.icon;
        return (
          <li
            key={countdown.type}
            className="inline-flex h-[30px] items-center gap-1.5 rounded-full border border-border bg-background pr-3 pl-2.5 text-[13px] text-ink-secondary"
          >
            <Icon className="size-3.5 shrink-0" style={{ color: countdown.iconColor }} />
            {countdown.label}
            <span className="font-medium text-ink tabular-nums">{value}</span>
          </li>
        );
      })}
    </ul>
  );
}
