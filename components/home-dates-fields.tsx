import { PlaneLanding, PlaneTakeoff } from "lucide-react";
import type { ReactNode } from "react";

import { HomeDateField } from "@/components/home-date-field";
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
      <div className="flex flex-col gap-2.5">
        <HomeDateField
          label="Landing in Oakville"
          icon={PlaneLanding}
          iconClassName="bg-brand-soft text-brand"
          value={form.homeFrom}
          onChange={(homeFrom) => update(normalizeHomeDates({ homeFrom, homeTo: form.homeTo }))}
        />
        <HomeDateField
          label="Heading back"
          icon={PlaneTakeoff}
          iconClassName="bg-gold-sand text-gold-text"
          value={form.homeTo}
          minDate={form.homeFrom}
          onChange={(homeTo) => update({ homeTo })}
        />
        {children}
      </div>
      <div>
        <Label htmlFor="coming-from" className="text-label font-medium text-ink">
          Sailing in from <span className="font-normal text-ink-muted">(optional)</span>
        </Label>
        <Input
          id="coming-from"
          value={form.comingFrom}
          onChange={(event) => update({ comingFrom: event.target.value })}
          placeholder="City, like Vancouver or London"
          maxLength={COMING_FROM_MAX_LENGTH}
          className="mt-2 h-12 px-3.5 text-body"
        />
      </div>
    </>
  );
}
