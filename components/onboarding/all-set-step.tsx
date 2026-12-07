import { KeyRound, Share } from "lucide-react";

import { AllSetBadge } from "@/components/onboarding/all-set-badge";
import { buildOnboardingSummaryRows, type OnboardingForm } from "@/lib/onboarding";

interface AllSetStepProps {
  friendName: string;
  form: OnboardingForm;
}

export function AllSetStep({ friendName, form }: AllSetStepProps) {
  return (
    <>
      <div className="mt-2 flex justify-center">
        <AllSetBadge />
      </div>
      <h1 className="mt-2 text-center text-headline leading-tight text-ink">
        You&apos;re all set, {friendName}. <span className="text-headline-grey">The crew can see when you&apos;re around.</span>
      </h1>
      <dl className="mt-5 divide-y divide-border rounded-xl border border-border px-4">
        {buildOnboardingSummaryRows(form).map((row) => (
          <div key={row.label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-ink-muted">{row.label}</dt>
            <dd className="text-right font-medium text-ink">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-start gap-3 rounded-xl bg-brand-soft p-3.5">
          <Share className="size-5 shrink-0 text-brand" strokeWidth={1.8} />
          <p className="text-label leading-normal text-ink-secondary">
            <span className="font-medium text-ink">Add it to your Home Screen.</span> Tap Share, then Add to Home Screen,
            so it opens like an app.
          </p>
        </div>
        <div className="flex items-start gap-3 rounded-xl bg-gold-soft p-3.5">
          <KeyRound className="size-5 shrink-0 text-gold-text" strokeWidth={1.8} />
          <p className="text-label leading-normal text-ink-secondary">
            <span className="font-medium text-ink">Your link is your key.</span> Anyone with it can post as you, so keep it
            to yourself.
          </p>
        </div>
      </div>
    </>
  );
}
