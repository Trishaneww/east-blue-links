import { Lock } from "lucide-react";
import Link from "next/link";

import { PlanDot } from "@/components/calendar/plan-dot";
import { formatCrewMemberName, type CrewMember } from "@/lib/crew";
import { formatEventDates, formatEventTime } from "@/lib/event-schedule";
import type { CalendarEvent } from "@/lib/events";

interface PlanCardProps {
  event: CalendarEvent;
  crewMembersById: Map<string, CrewMember>;
}

export function PlanCard({ event, crewMembersById }: PlanCardProps) {
  const creatorName = formatCrewMemberName(crewMembersById, event.createdBy);

  return (
    <Link
      href={`/plans/${event.id}`}
      className="block grow rounded-xl border border-border bg-background px-3.5 py-3 hover:border-brand-faded"
    >
      <div className="flex items-center gap-2">
        <PlanDot creatorId={event.createdBy} />
        <p className="truncate text-body font-medium tracking-[-0.01em] text-ink">{event.title}</p>
        {event.visibility === "invited" && (
          <Lock aria-label="Only invited" className="size-3.5 shrink-0 text-ink-muted" strokeWidth={1.8} />
        )}
      </div>
      <p className="mt-0.5 ml-4 truncate text-label text-ink-muted">
        {event.location ? `${event.location} · added by ${creatorName}` : `Added by ${creatorName}`}
      </p>
      <p className="mt-2.5 ml-4 text-label text-ink-secondary tabular-nums">
        {event.type === "trip" ? formatEventDates(event) : formatEventTime(event)}
      </p>
    </Link>
  );
}
