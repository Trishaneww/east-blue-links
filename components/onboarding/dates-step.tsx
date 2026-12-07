import { HomeDatesFields } from "@/components/home-dates-fields";
import { Button } from "@/components/ui/button";
import { CALENDAR_END_DATE, CALENDAR_START_DATE } from "@/constants/calendar";
import type { OnboardingForm } from "@/lib/onboarding";

interface DatesStepProps {
  form: OnboardingForm;
  update: (changes: Partial<OnboardingForm>) => void;
}

export function DatesStep({ form, update }: DatesStepProps) {
  return (
    <>
      <h1 className="mt-8 text-headline leading-tight text-ink">
        When do you make port?{" "}
        <span className="text-headline-grey">Your dates show next to your name, so the crew knows when you&apos;re around.</span>
      </h1>
      <div className="mt-7 flex flex-col gap-6">
        <HomeDatesFields form={form} update={update}>
          <Button
            variant="outline"
            className="h-9 self-start rounded-full px-3.5 text-label text-ink-secondary"
            onClick={() => update({ homeFrom: CALENDAR_START_DATE, homeTo: CALENDAR_END_DATE })}
          >
            I&apos;m here the whole time
          </Button>
        </HomeDatesFields>
      </div>
    </>
  );
}
