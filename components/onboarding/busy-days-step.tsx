import { BusyDaysCalendar } from "@/components/busy-days-calendar";
import type { OnboardingForm } from "@/lib/onboarding";

interface BusyDaysStepProps {
  form: OnboardingForm;
  busyDates: Set<string>;
  onToggleDate: (isoDate: string) => void;
}

export function BusyDaysStep({ form, busyDates, onToggleDate }: BusyDaysStepProps) {
  return (
    <>
      <span className="mt-7 self-start rounded-full border border-border bg-panel px-2.5 py-0.5 text-caption font-medium text-ink-secondary">
        Optional
      </span>
      <h1 className="mt-3 text-headline leading-tight text-ink">
        Any days you&apos;re booked?{" "}
        <span className="text-headline-grey">Tap family days or other plans. Everything else counts as free.</span>
      </h1>
      <div className="mt-5">
        <BusyDaysCalendar
          homeFrom={form.homeFrom}
          homeTo={form.homeTo}
          busyDates={busyDates}
          onToggleDate={onToggleDate}
        />
      </div>
    </>
  );
}
