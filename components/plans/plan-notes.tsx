export function PlanNotes({ notes }: { notes: string }) {
  return (
    <section className="rounded-xl border border-border bg-background p-4">
      <h2 className="text-body font-medium tracking-normal text-ink">Notes</h2>
      <p className="mt-2 text-sm leading-relaxed whitespace-pre-line text-ink-secondary">
        {notes}
      </p>
    </section>
  );
}
