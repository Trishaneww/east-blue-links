import Link from 'next/link';

import { ActivitySentence } from '@/components/activity/activity-sentence';
import { RestoreButton } from '@/components/activity/restore-button';
import { FriendAvatar } from '@/components/friend-avatar';
import type { ActivityEntry } from '@/lib/activity';
import {
  describeActivityEntry,
  listRestorableEntryIds,
} from '@/lib/activity-feed';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import { formatRelativeTime } from '@/lib/formatters';

interface ActivityPanelProps {
  entries: ActivityEntry[];
  now: Date;
  crewMembersById: Map<string, CrewMember>;
}

export function ActivityPanel({
  entries,
  now,
  crewMembersById,
}: ActivityPanelProps) {
  const restorableEntryIds = listRestorableEntryIds(entries);

  return (
    <section>
      <div className="flex items-center justify-between">
        <h2 className="text-subtitle font-medium tracking-normal text-ink">
          Activity
        </h2>
        <Link
          href="/activity"
          className="text-sm font-medium text-brand hover:text-brand-text"
        >
          See all
        </Link>
      </div>
      <p className="mt-1.5 mb-1 text-sm text-ink-secondary">
        Every change, and who made it.
      </p>
      {entries.length === 0 && (
        <p className="border-t border-divider pt-3 text-sm text-ink-muted">
          No changes yet.
        </p>
      )}
      <ol className="divide-y divide-divider border-t border-divider">
        {entries.map((entry) => {
          const actorName = formatCrewMemberName(
            crewMembersById,
            entry.friendId,
          );
          return (
            <li key={entry.id} className="flex gap-2.5 py-3">
              <FriendAvatar
                friendId={entry.friendId}
                name={actorName}
                avatarId={crewMembersById.get(entry.friendId)?.avatarId ?? null}
                size="sm"
              />
              <div className="min-w-0">
                <ActivitySentence
                  actorName={actorName}
                  description={describeActivityEntry(entry, crewMembersById)}
                  className="text-sm"
                />
                <div className="mt-px flex items-center gap-2 text-caption text-ink-muted">
                  {formatRelativeTime(entry.createdAt, now)}
                  {restorableEntryIds.has(entry.id) && entry.eventId && (
                    <RestoreButton
                      eventId={entry.eventId}
                      title={entry.eventTitle ?? 'the plan'}
                    />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
