import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface EmailInvitesSwitchProps {
  email: string;
  isChecked: boolean;
  onCheckedChange: (isChecked: boolean) => void;
}

export function EmailInvitesSwitch({ email, isChecked, onCheckedChange }: EmailInvitesSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-border px-3.5 py-3">
      <div>
        <Label htmlFor="email-invites" className="text-sm font-medium text-ink">
          Email me new hangouts
        </Label>
        <p className="mt-0.5 text-caption text-ink-muted">Sent to {email}</p>
      </div>
      <Switch id="email-invites" checked={isChecked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
