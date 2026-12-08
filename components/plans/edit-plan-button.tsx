'use client';

import { Pencil } from 'lucide-react';

import { PlanFormSheet } from '@/components/plans/plan-form-sheet';
import { Button } from '@/components/ui/button';
import type { CrewMember } from '@/lib/crew';
import type { PlanForm } from '@/lib/plan-form';

interface EditPlanButtonProps {
  eventId: string;
  initialForm: PlanForm;
  crewMembers: CrewMember[];
  lockedInviteeIds: string[];
}

export function EditPlanButton({
  eventId,
  initialForm,
  crewMembers,
  lockedInviteeIds,
}: EditPlanButtonProps) {
  return (
    <PlanFormSheet
      eventId={eventId}
      initialForm={initialForm}
      crewMembers={crewMembers}
      lockedInviteeIds={lockedInviteeIds}
    >
      <Button
        variant="outline"
        className="h-10 rounded-full bg-background px-3.5 text-label"
      >
        <Pencil className="size-4" strokeWidth={1.8} />
        Edit
      </Button>
    </PlanFormSheet>
  );
}
