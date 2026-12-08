import { RsvpButtons } from '@/components/plans/rsvp-buttons';
import type { RsvpStatus } from '@/constants/rsvps';

interface RsvpSectionProps {
  eventId: string;
  savedStatus: RsvpStatus | null;
}

export function RsvpSection({ eventId, savedStatus }: RsvpSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-[24px] leading-tight tracking-[-0.02em] text-ink">
        Are you in?{' '}
        <span className="text-headline-grey">
          Tap once. You can change it anytime.
        </span>
      </h2>
      <RsvpButtons eventId={eventId} savedStatus={savedStatus} size="large" />
    </section>
  );
}
