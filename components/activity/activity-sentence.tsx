import type { ActivityDescription } from '@/lib/activity-feed';
import { cn } from '@/lib/utils';

interface ActivitySentenceProps {
  actorName: string;
  description: ActivityDescription;
  isSubjectEmphasized?: boolean;
  className?: string;
}

export function ActivitySentence({
  actorName,
  description,
  isSubjectEmphasized = true,
  className,
}: ActivitySentenceProps) {
  return (
    <p className={cn('leading-[1.45] text-ink-secondary', className)}>
      <span className="font-medium text-ink">{actorName}</span>{' '}
      {description.verb}
      {description.subject && (
        <>
          {' '}
          <span
            className={cn(
              isSubjectEmphasized && 'font-medium text-ink',
              description.isSubjectDeleted &&
                'font-normal text-ink-secondary line-through',
            )}
          >
            {description.subject}
          </span>
        </>
      )}
    </p>
  );
}
