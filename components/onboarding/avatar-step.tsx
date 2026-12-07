import { AvatarPicker } from "@/components/avatar-picker";
import { EmailInvitesSwitch } from "@/components/email-invites-switch";
import type { OnboardingForm } from "@/lib/onboarding";
import type { AvatarClaim } from "@/lib/profiles";

interface AvatarStepProps {
  currentFriendId: string;
  email: string;
  form: OnboardingForm;
  avatarClaims: AvatarClaim[];
  update: (changes: Partial<OnboardingForm>) => void;
}

export function AvatarStep({ currentFriendId, email, form, avatarClaims, update }: AvatarStepProps) {
  return (
    <>
      <h1 className="mt-7 text-headline leading-tight text-ink">
        Pick your avatar. <span className="text-headline-grey">Once someone claims a character, it&apos;s gone.</span>
      </h1>
      <div className="mt-5">
        <AvatarPicker
          currentFriendId={currentFriendId}
          pickedAvatarId={form.avatarId}
          avatarClaims={avatarClaims}
          onPick={(avatar) => update({ avatarId: avatar.id })}
        />
      </div>
      <div className="mt-5">
        <EmailInvitesSwitch
          email={email}
          isChecked={form.hasEmailOptIn}
          onCheckedChange={(hasEmailOptIn) => update({ hasEmailOptIn })}
        />
      </div>
    </>
  );
}
