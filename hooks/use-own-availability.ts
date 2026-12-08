'use client';

import { useOptimistic, useTransition } from 'react';
import { toast } from 'sonner';

import { setAvailability } from '@/actions/availability';
import type { AvailabilityStatus } from '@/constants/availability';
import { cycleAvailabilityStatus, type AvailabilityCell } from '@/lib/free-days';

export function useOwnAvailability(savedCells: AvailabilityCell[]) {
  const [cells, setOptimisticCell] = useOptimistic(
    savedCells,
    (currentCells, changedCell: { date: string; status: AvailabilityStatus }) =>
      currentCells.map((cell) =>
        cell.date === changedCell.date
          ? { ...cell, status: changedCell.status }
          : cell,
      ),
  );
  const [, startTransition] = useTransition();

  function cycleDay(cell: AvailabilityCell) {
    if (!cell.isEditable || !cell.status) return;
    const nextStatus = cycleAvailabilityStatus(cell.status);
    startTransition(async () => {
      setOptimisticCell({ date: cell.date, status: nextStatus });
      try {
        await setAvailability(cell.date, nextStatus);
      } catch {
        toast.error("Couldn't save that day. Try again.");
      }
    });
  }

  return { cells, cycleDay };
}
