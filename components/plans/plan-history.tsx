import { ActivitySentence } from '@/components/activity/activity-sentence';
import { ChangeDiffs } from '@/components/activity/change-diffs';
import type { ActivityEntry } from '@/lib/activity';
import { describeActivityEntry } from '@/lib/activity-feed';
import { formatCrewMemberName, type CrewMember } from '@/lib/crew';
import { formatTimestampMonthDayTime } from '@/lib/formatters';

interface PlanHistoryProps {
  entries: ActivityEntry[];
  crewMembersById: Map<string, CrewMember>;
}

export function PlanHistory({ entries, crewMembersById }: PlanHistoryProps) {
  return (
    <section className="rounded-xl border border-border bg-background p-4">
      <h2 className="mb-3 text-body font-medium tracking-normal text-ink">
        History
      </h2>
      <ol className="ml-1 flex flex-col gap-3 border-l-2 border-border pl-3.5">
        {entries.map((entry) => {
          const description = describeActivityEntry(entry, crewMembersById, {
            isInsidePlan: true,
          });
          return (
            <li key={entry.id}>
              <ActivitySentence
                actorName={formatCrewMemberName(
                  crewMembersById,
                  entry.friendId,
                )}
                description={description}
                isSubjectEmphasized={false}
                className="text-label"
              />
              <ChangeDiffs diffs={description.diffs} />
              <p className="mt-0.5 text-caption text-ink-muted tabular-nums">
                {formatTimestampMonthDayTime(entry.createdAt)}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
