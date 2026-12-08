'use client';

import { Plus } from 'lucide-react';

import { PlanFormSheet } from '@/components/plans/plan-form-sheet';
import { Button } from '@/components/ui/button';
import type { CrewMember } from '@/lib/crew';
import { buildNewPlanForm } from '@/lib/plan-form';

interface AddPlanButtonProps {
  currentFriendId: string;
  crewMembers: CrewMember[];
  defaultDate: string;
  type: 'floating' | 'inline' | 'primary';
}

export function AddPlanButton({
  currentFriendId,
  crewMembers,
  defaultDate,
  type,
}: AddPlanButtonProps) {
  return (
    <PlanFormSheet
      initialForm={buildNewPlanForm(defaultDate)}
      crewMembers={crewMembers}
      lockedInviteeIds={[currentFriendId]}
    >
      {type === 'floating' ? (
        <Button
          aria-label="Add a plan"
          className="fixed right-5 bottom-[calc(env(safe-area-inset-bottom)+92px)] z-30 size-14 rounded-full shadow-[0_4px_12px_rgb(10_37_64/0.16)] lg:hidden"
        >
          <Plus className="size-[22px]" strokeWidth={2.2} />
        </Button>
      ) : type === 'primary' ? (
        <Button size="lg" className="w-full">
          Plan one
        </Button>
      ) : (
        <Button variant="outline" className="h-9 px-3.5 text-sm">
          Add plan
        </Button>
      )}
    </PlanFormSheet>
  );
}
