"use client";

import type { ReactNode } from "react";

import { AvatarPicker } from "@/components/avatar-picker";
import { EmailInvitesSwitch } from "@/components/email-invites-switch";
import { HomeDatesFields } from "@/components/home-dates-fields";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useProfileForm } from "@/hooks/use-profile-form";
import type { ProfileSettings } from "@/lib/profile-settings";

interface ProfileSheetProps {
  settings: ProfileSettings;
  children: ReactNode;
}

export function ProfileSheet({ settings, children }: ProfileSheetProps) {
  const profile = useProfileForm({ initialForm: settings.profileForm, initialAvatarClaims: settings.avatarClaims });
  const { form, update } = profile;

  return (
    <Sheet open={profile.isOpen} onOpenChange={profile.changeIsOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="px-6 pt-6">
          <SheetTitle className="text-title text-ink">Your profile</SheetTitle>
          <SheetDescription>Changes show up for the whole crew.</SheetDescription>
        </SheetHeader>
        <div className="flex grow flex-col gap-6 overflow-y-auto px-6">
          <HomeDatesFields form={form} update={update} />
          <section>
            <h3 className="mb-3 text-label font-medium text-ink">Avatar</h3>
            <AvatarPicker
              currentFriendId={settings.friendId}
              pickedAvatarId={form.avatarId}
              avatarClaims={profile.avatarClaims}
              onPick={(avatar) => update({ avatarId: avatar.id })}
            />
          </section>
          <EmailInvitesSwitch
            email={settings.email}
            isChecked={form.hasEmailOptIn}
            onCheckedChange={(hasEmailOptIn) => update({ hasEmailOptIn })}
          />
        </div>
        <SheetFooter className="px-6">
          <Button size="lg" className="w-full" disabled={profile.isPending} onClick={profile.save}>
            Save changes
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
