import { Clock, Lock, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';

import { BackButton } from '@/components/back-button';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import {
  findTripTheme,
  formatEventDates,
  formatEventTime,
  formatEventTypeLabel,
} from '@/lib/event-schedule';
import type { CalendarEvent } from '@/lib/events';
import { formatNameList, formatTimestampMonthDay } from '@/lib/formatters';

interface PlanHeaderProps {
  event: CalendarEvent;
  crewMembersById: Map<string, CrewMember>;
  actionButtons: ReactNode;
}

export function PlanHeader({
  event,
  crewMembersById,
  actionButtons,
}: PlanHeaderProps) {
  const theme = findTripTheme(event);
  const creatorName = formatCrewMemberName(crewMembersById, event.createdBy);
  const editorName = event.updatedBy
    ? formatCrewMemberName(crewMembersById, event.updatedBy)
    : null;
  const invitedNames = event.invitedFriendIds.map((friendId) =>
    formatCrewMemberName(crewMembersById, friendId),
  );

  return (
    <header className="rounded-xl border border-border bg-panel px-5 pt-5 pb-7 lg:mt-8 lg:px-8 lg:pt-6">
      <div className="flex justify-between">
        <BackButton />
        <div className="flex gap-2">{actionButtons}</div>
      </div>
      <p
        className="mt-8 text-[11px] font-medium text-ink-muted"
        style={{ color: theme?.pillIconColor }}
      >
        {formatEventTypeLabel(event)}
      </p>
      <h1
        className="mt-1.5 text-[40px] leading-tight tracking-[-0.02em] text-ink"
        style={{ color: theme?.textColor }}
      >
        {event.title}
      </h1>
      <p className="mt-1.5 text-body text-ink-secondary">
        {formatEventDates(event)}
      </p>
      <div className="mt-3 flex flex-col gap-1.5 text-sm text-ink-secondary">
        {event.type === 'link' && (
          <span className="flex items-center gap-2 tabular-nums">
            <Clock className="size-4 text-ink-muted" strokeWidth={1.7} />
            {formatEventTime(event)}
          </span>
        )}
        {event.location && (
          <span className="flex items-center gap-2">
            <MapPin className="size-4 text-ink-muted" strokeWidth={1.7} />
            {event.location}
          </span>
        )}
        {event.visibility === 'invited' && (
          <span className="flex items-center gap-2">
            <Lock className="size-4 text-ink-muted" strokeWidth={1.7} />
            Only {formatNameList(invitedNames)}
          </span>
        )}
      </div>
      <p className="mt-3.5 text-caption text-ink-muted">
        Added by {creatorName} · {formatTimestampMonthDay(event.createdAt)}
        {editorName && ` · edited by ${editorName}`}
      </p>
    </header>
  );
}
