import { DEFAULT_FRIEND_COLOR, FRIEND_COLORS } from '@/constants/friend-colors';
import { cn } from '@/lib/utils';

interface PlanDotProps {
  creatorId: string;
  className?: string;
}

export function PlanDot({ creatorId, className }: PlanDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('size-2 shrink-0 rounded-full', className)}
      style={{
        backgroundColor: FRIEND_COLORS[creatorId] ?? DEFAULT_FRIEND_COLOR,
      }}
    />
  );
}
