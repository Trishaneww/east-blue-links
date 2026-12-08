import {
  AVAILABILITY_CELL_CLASS_NAMES,
  AVAILABILITY_ICONS,
  AVAILABILITY_LABELS,
} from '@/constants/availability';
import { formatWeekdayMonthDay } from '@/lib/formatters';
import type { AvailabilityCell } from '@/lib/free-days';
import { cn } from '@/lib/utils';

interface AvailabilityDayProps {
  cell: AvailabilityCell;
  onCycle?: () => void;
}

export function AvailabilityDay({ cell, onCycle }: AvailabilityDayProps) {
  if (!cell.status) return <span aria-hidden="true" />;
  const Icon = AVAILABILITY_ICONS[cell.status];
  const label = `${formatWeekdayMonthDay(cell.date)}: ${AVAILABILITY_LABELS[cell.status]}`;
  const className = cn(
    'flex h-[34px] items-center justify-center rounded-lg lg:h-10',
    AVAILABILITY_CELL_CLASS_NAMES[cell.status],
  );
  const icon = Icon && (
    <Icon
      aria-hidden="true"
      className={cell.status === 'away' ? 'size-[18px]' : 'size-4'}
      strokeWidth={cell.status === 'away' ? 1.7 : 2}
    />
  );

  if (!onCycle || !cell.isEditable)
    return (
      <div role="img" aria-label={label} className={className}>
        {icon}
      </div>
    );
  return (
    <button
      type="button"
      aria-label={`${label}. Tap to change.`}
      onClick={onCycle}
      className={cn(
        className,
        'cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
      )}
    >
      {icon}
    </button>
  );
}
