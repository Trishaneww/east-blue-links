import { ActivitySentence } from '@/components/activity/activity-sentence';
import { ChangeDiffs } from '@/components/activity/change-diffs';
import { RestoreButton } from '@/components/activity/restore-button';
import { FriendAvatar } from '@/components/friend-avatar';
import type { ActivityEntry } from '@/lib/activity';
import {
  describeActivityEntry,
  groupActivityEntriesByDay,
  listRestorableEntryIds,
} from '@/lib/activity-feed';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import { formatTimestampTime } from '@/lib/formatters';

interface ActivityFeedProps {
  entries: ActivityEntry[];
  todayIsoDate: string;
  crewMembersById: Map<string, CrewMember>;
}

export function ActivityFeed({
  entries,
  todayIsoDate,
  crewMembersById,
}: ActivityFeedProps) {
  if (entries.length === 0) {
    return (
      <p className="mt-6 text-sm text-ink-muted">
        Nothing here yet. Changes to plans show up as they happen.
      </p>
    );
  }

  const restorableEntryIds = listRestorableEntryIds(entries);

  return (
    <div className="flex flex-col gap-[18px]">
      {groupActivityEntriesByDay(entries, todayIsoDate).map((group) => (
        <section key={group.label}>
          <h2 className="mb-3.5 text-label font-medium tracking-normal text-ink-muted">
            {group.label}
          </h2>
          <ol className="flex flex-col gap-3.5">
            {group.entries.map((entry, entryIndex) => {
              const actorName = formatCrewMemberName(
                crewMembersById,
                entry.friendId,
              );
              const description = describeActivityEntry(entry, crewMembersById);
              const isLastInGroup = entryIndex === group.entries.length - 1;

              return (
                <li key={entry.id} className="relative flex gap-3">
                  {!isLastInGroup && (
                    <span
                      aria-hidden="true"
                      className="absolute top-10 -bottom-3.5 left-[17px] w-0.5 bg-border"
                    />
                  )}
                  <FriendAvatar
                    friendId={entry.friendId}
                    name={actorName}
                    avatarId={
                      crewMembersById.get(entry.friendId)?.avatarId ?? null
                    }
                    size="md"
                  />
                  <div className="min-w-0 grow pb-0.5">
                    <ActivitySentence
                      actorName={actorName}
                      description={description}
                      className="mt-[5px] text-sm"
                    />
                    <ChangeDiffs diffs={description.diffs} />
                    {restorableEntryIds.has(entry.id) && entry.eventId && (
                      <div className="mt-2">
                        <RestoreButton
                          eventId={entry.eventId}
                          title={entry.eventTitle ?? 'the plan'}
                        />
                      </div>
                    )}
                    <p className="mt-[3px] text-caption text-ink-muted tabular-nums">
                      {formatTimestampTime(entry.createdAt)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
