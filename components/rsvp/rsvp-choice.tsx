import { RSVP_BUTTON_LABELS, RSVP_STATUSES, type RsvpStatus } from '@/constants/rsvps';

export function RsvpChoice({ pickedStatus }: { pickedStatus: RsvpStatus | null }) {
  return (
    <fieldset>
      <legend className="text-label font-medium text-ink">Your answer</legend>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {RSVP_STATUSES.map((status) => (
          <label
            key={status}
            className="flex h-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-sm text-ink transition-colors hover:bg-panel has-checked:border-brand has-checked:bg-brand has-checked:text-white has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
          >
            <input
              type="radio"
              name="status"
              value={status}
              defaultChecked={status === pickedStatus}
              required
              className="sr-only"
            />
            {RSVP_BUTTON_LABELS[status]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
