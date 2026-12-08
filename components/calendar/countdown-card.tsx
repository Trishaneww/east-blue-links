import type { CountdownProgress } from '@/lib/countdowns';
import { formatDaysLeft, formatWeekdayDateRange } from '@/lib/formatters';

export function CountdownCard({ progress }: { progress: CountdownProgress }) {
  const { countdown, daysLeft } = progress;

  return (
    <section className="min-w-0 flex-1 rounded-[10px] bg-background px-5 py-4">
      <h2 className="flex items-center gap-1.5 text-label text-ink-secondary">
        <countdown.icon className="size-3.5 shrink-0" style={{ color: countdown.iconColor }} />
        {countdown.headingLabel}
      </h2>
      <p className="mt-1 text-title text-ink tabular-nums">{formatDaysLeft(daysLeft)}</p>
      <p className="mt-1 truncate text-caption text-ink-muted tabular-nums">
        {formatWeekdayDateRange(countdown.startDate, countdown.endDate)}
      </p>
    </section>
  );
}
