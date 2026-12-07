import type { ReactNode } from "react";

import { BoatArrivingIcon, BoatLeavingIcon } from "@/components/boat-icons";
import { DateField } from "@/components/date-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { COMING_FROM_MAX_LENGTH } from "@/constants/onboarding";
import { normalizeHomeDates } from "@/lib/home-dates";
import type { ProfileForm } from "@/lib/profile-settings";

interface HomeDatesFieldsProps {
  form: ProfileForm;
  update: (changes: Partial<ProfileForm>) => void;
  children?: ReactNode;
}

export function HomeDatesFields({ form, update, children }: HomeDatesFieldsProps) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <DateField
            id="home-from"
            label="Landing in Oakville"
            icon={<BoatArrivingIcon className="size-5 text-brand" />}
            value={form.homeFrom}
            onChange={(homeFrom) => update(normalizeHomeDates({ homeFrom, homeTo: form.homeTo }))}
          />
          <DateField
            id="home-to"
            label="Heading back"
            icon={<BoatLeavingIcon className="size-5 text-gold-text" />}
            value={form.homeTo}
            minDate={form.homeFrom}
            onChange={(homeTo) => update({ homeTo })}
          />
        </div>
        {children}
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="coming-from" className="text-sm font-medium text-ink">
          Sailing in from <span className="font-normal text-ink-muted">(optional)</span>
        </Label>
        <Input
          id="coming-from"
          value={form.comingFrom}
          onChange={(event) => update({ comingFrom: event.target.value })}
          placeholder="City, like Vancouver or London"
          autoComplete="off"
          maxLength={COMING_FROM_MAX_LENGTH}
        />
      </div>
    </>
  );
}
