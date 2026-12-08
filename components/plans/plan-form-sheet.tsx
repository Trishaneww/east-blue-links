"use client";

import type { ReactNode } from "react";

import { PlanFormFields } from "@/components/plans/plan-form-fields";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { EVENT_TYPE_LABELS } from "@/constants/events";
import { usePlanForm } from "@/hooks/use-plan-form";
import type { CrewMember } from "@/lib/crew";
import type { PlanForm } from "@/lib/plan-form";

interface PlanFormSheetProps {
  initialForm: PlanForm;
  eventId?: string;
  crewMembers: CrewMember[];
  lockedInviteeIds: string[];
  children: ReactNode;
}

export function PlanFormSheet({ initialForm, eventId, crewMembers, lockedInviteeIds, children }: PlanFormSheetProps) {
  const plan = usePlanForm({ initialForm, eventId });
  const isEditing = Boolean(eventId);

  return (
    <Sheet open={plan.isOpen} onOpenChange={plan.changeIsOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="text-title text-ink">{isEditing ? "Edit plan" : "Add a plan"}</SheetTitle>
          <SheetDescription>
            {isEditing ? "Changes show up in Activity for the crew." : "Everyone it's shared with sees it on their calendar."}
          </SheetDescription>
        </SheetHeader>
        <div className="flex grow flex-col gap-5 overflow-y-auto px-6 pb-6">
          <PlanFormFields plan={plan} crewMembers={crewMembers} lockedInviteeIds={lockedInviteeIds} />
        </div>
        <SheetFooter className="border-t border-border px-6">
          <Button size="lg" className="w-full" disabled={!plan.isReady || plan.isPending} onClick={plan.save}>
            {isEditing ? "Save changes" : `Add ${EVENT_TYPE_LABELS[plan.form.type].toLowerCase()}`}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
