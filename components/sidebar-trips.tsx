import { Plane } from "lucide-react";
import Link from "next/link";

import { findTripTheme } from "@/lib/event-schedule";
import { formatMonthDay } from "@/lib/formatters";

export interface SidebarTrip {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
}

export function SidebarTrips({ trips }: { trips: SidebarTrip[] }) {
  if (trips.length === 0) return null;

  return (
    <section>
      <h2 className="mb-1.5 ml-2 text-label font-medium tracking-normal text-ink-muted">Trips</h2>
      {trips.map((trip) => {
        const theme = findTripTheme({ type: "trip", startDate: trip.startDate, endDate: trip.endDate });
        const Icon = theme?.icon ?? Plane;
        return (
          <Link key={trip.id} href={`/plans/${trip.id}`} className="flex h-[34px] items-center gap-3 rounded-md px-2 text-sm font-medium text-ink hover:bg-panel">
            <span className="flex size-[18px] items-center justify-center rounded-[5px] bg-panel" style={{ color: theme?.textColor }}>
              <Icon className="size-3" strokeWidth={1.8} />
            </span>
            <span className="truncate">{trip.title}</span>
            <span className="ml-auto text-caption font-normal text-ink-muted tabular-nums">{formatMonthDay(trip.startDate)}</span>
          </Link>
        );
      })}
    </section>
  );
}
