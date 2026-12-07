'use client';

import { DateField } from '@/components/date-field';
import { InviteePicker } from '@/components/plans/invitee-picker';
import { PlanTimeFields } from '@/components/plans/plan-time-fields';
import { SegmentedControl } from '@/components/segmented-control';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  EVENT_LOCATION_MAX_LENGTH,
  EVENT_NOTES_MAX_LENGTH,
  EVENT_TITLE_MAX_LENGTH,
  EVENT_TYPE_LABELS,
  EVENT_TYPES,
  EVENT_VISIBILITY_OPTIONS,
} from '@/constants/events';
import type { usePlanForm } from '@/hooks/use-plan-form';
import type { CrewMember } from '@/lib/crew';

interface PlanFormFieldsProps {
  plan: ReturnType<typeof usePlanForm>;
  crewMembers: CrewMember[];
  lockedInviteeIds: string[];
}

export function PlanFormFields({
  plan,
  crewMembers,
  lockedInviteeIds,
}: PlanFormFieldsProps) {
  const { form, update } = plan;

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="plan-title" className="text-sm font-medium text-ink">
          What&apos;s the plan?
        </Label>
        <Input
          id="plan-title"
          value={form.title}
          onChange={(event) => update({ title: event.target.value })}
          placeholder="Bowling night"
          autoComplete="off"
          maxLength={EVENT_TITLE_MAX_LENGTH}
        />
      </div>

      <SegmentedControl
        label="Plan type"
        value={form.type}
        options={EVENT_TYPES.map((eventType) => ({ value: eventType, label: EVENT_TYPE_LABELS[eventType] }))}
        onChange={plan.changeType}
      />

      <div className={form.type === 'trip' ? 'grid grid-cols-2 gap-3' : undefined}>
        <DateField
          id="plan-start-date"
          label={form.type === 'trip' ? 'Starts' : 'Date'}
          value={form.startDate}
          onChange={plan.changeStartDate}
        />
        {form.type === 'trip' && (
          <DateField
            id="plan-end-date"
            label="Ends"
            value={form.endDate}
            minDate={form.startDate}
            onChange={(endDate) => update({ endDate })}
          />
        )}
      </div>

      {form.type === 'link' && (
        <PlanTimeFields form={form} update={update} onStartTimeChange={plan.changeStartTime} />
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="plan-location" className="text-sm font-medium text-ink">
          Where <span className="font-normal text-ink-muted">(optional)</span>
        </Label>
        <Input
          id="plan-location"
          value={form.location}
          onChange={(event) => update({ location: event.target.value })}
          placeholder="Playdium"
          autoComplete="off"
          maxLength={EVENT_LOCATION_MAX_LENGTH}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="plan-notes" className="text-sm font-medium text-ink">
          Notes <span className="font-normal text-ink-muted">(optional)</span>
        </Label>
        <Textarea
          id="plan-notes"
          value={form.notes}
          onChange={(event) => update({ notes: event.target.value })}
          placeholder="Anything the crew should know"
          maxLength={EVENT_NOTES_MAX_LENGTH}
        />
      </div>

      <div>
        <p className="text-sm font-medium text-ink">Who can see it</p>
        <div className="mt-1.5">
          <SegmentedControl
            label="Who can see it"
            value={form.visibility}
            options={EVENT_VISIBILITY_OPTIONS}
            onChange={(visibility) => update({ visibility })}
          />
        </div>
        {form.visibility === 'invited' && (
          <InviteePicker
            crewMembers={crewMembers}
            invitedFriendIds={form.invitedFriendIds}
            lockedInviteeIds={lockedInviteeIds}
            onToggle={plan.toggleInvitee}
          />
        )}
      </div>
    </>
  );
}
