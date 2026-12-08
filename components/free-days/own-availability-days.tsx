'use client';

import { AvailabilityDay } from '@/components/free-days/availability-day';
import { useOwnAvailability } from '@/hooks/use-own-availability';
import type { AvailabilityCell } from '@/lib/free-days';

export function OwnAvailabilityDays({ savedCells }: { savedCells: AvailabilityCell[] }) {
  const { cells, cycleDay } = useOwnAvailability(savedCells);
  return cells.map((cell) => (
    <AvailabilityDay key={cell.date} cell={cell} onCycle={() => cycleDay(cell)} />
  ));
}
