"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { createEvent, updateEvent } from "@/actions/events";
import { isPlanFormReady, type PlanForm } from "@/lib/plan-form";

interface UsePlanFormOptions {
  initialForm: PlanForm;
  eventId?: string;
}

export function usePlanForm({ initialForm, eventId }: UsePlanFormOptions) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [isPending, startTransition] = useTransition();

  function update(changes: Partial<PlanForm>) {
    setForm((currentForm) => ({ ...currentForm, ...changes }));
  }

  function changeIsOpen(nextIsOpen: boolean) {
    setIsOpen(nextIsOpen);
    if (nextIsOpen) setForm(initialForm);
  }

  function changeType(type: PlanForm["type"]) {
    if (type === "trip") update({ type, isAllDay: true });
    else update({ type, endDate: form.startDate, isAllDay: false });
  }

  function changeStartDate(startDate: string) {
    const endDate = form.type === "link" || form.endDate < startDate ? startDate : form.endDate;
    update({ startDate, endDate });
  }

  function changeStartTime(startTime: string) {
    const endTime = form.endTime && form.endTime <= startTime ? "" : form.endTime;
    update({ startTime, endTime });
  }

  function toggleInvitee(friendId: string) {
    const invitedFriendIds = form.invitedFriendIds.includes(friendId)
      ? form.invitedFriendIds.filter((invitedFriendId) => invitedFriendId !== friendId)
      : [...form.invitedFriendIds, friendId];
    update({ invitedFriendIds });
  }

  function save() {
    startTransition(async () => {
      try {
        if (eventId) {
          await updateEvent(eventId, form);
          toast.success("Saved");
        } else {
          await createEvent(form);
          toast.success(`Added ${form.title.trim()}`);
        }
        setIsOpen(false);
        router.refresh();
      } catch {
        toast.error("Couldn't save that plan. Try again.");
      }
    });
  }

  return {
    isOpen,
    changeIsOpen,
    form,
    isReady: isPlanFormReady(form),
    isPending,
    update,
    changeType,
    changeStartDate,
    changeStartTime,
    toggleInvitee,
    save,
  };
}
