"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { claimAvatar, loadAvatarClaims } from "@/actions/avatar";
import { saveProfile } from "@/actions/profile";
import { formatAvatarTakenMessage } from "@/lib/avatars";
import type { ProfileForm } from "@/lib/profile-settings";
import type { AvatarClaim } from "@/lib/profiles";

interface UseProfileFormOptions {
  initialForm: ProfileForm;
  initialAvatarClaims: AvatarClaim[];
}

export function useProfileForm({ initialForm, initialAvatarClaims }: UseProfileFormOptions) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [avatarClaims, setAvatarClaims] = useState(initialAvatarClaims);
  const [isPending, startTransition] = useTransition();

  function update(changes: Partial<ProfileForm>) {
    setForm((currentForm) => ({ ...currentForm, ...changes }));
  }

  function changeIsOpen(nextIsOpen: boolean) {
    setIsOpen(nextIsOpen);
    if (!nextIsOpen) return;
    setForm(initialForm);
    loadAvatarClaims()
      .then(setAvatarClaims)
      .catch(() => toast.error("Couldn't check which characters are taken."));
  }

  function save() {
    startTransition(async () => {
      try {
        await saveProfile({
          homeFrom: form.homeFrom,
          homeTo: form.homeTo,
          comingFrom: form.comingFrom,
          hasEmailOptIn: form.hasEmailOptIn,
        });

        if (form.avatarId && form.avatarId !== initialForm.avatarId) {
          const claimResult = await claimAvatar(form.avatarId);
          setAvatarClaims(claimResult.avatarClaims);
          if (claimResult.type === "taken") {
            toast.error(formatAvatarTakenMessage(form.avatarId, claimResult.takenByName));
            update({ avatarId: initialForm.avatarId });
            return;
          }
        }

        toast.success("Profile saved");
        setIsOpen(false);
        router.refresh();
      } catch {
        toast.error("Couldn't save your profile. Try again.");
      }
    });
  }

  return { isOpen, changeIsOpen, form, avatarClaims, isPending, update, save };
}
