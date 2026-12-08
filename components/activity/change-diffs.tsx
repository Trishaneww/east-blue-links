export function ChangeDiffs({ diffs }: { diffs: string[] }) {
  if (diffs.length === 0) return null;

  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      {diffs.map((diff) => (
        <span key={diff} className="rounded-md border border-border bg-panel px-2 py-0.5 text-caption font-medium text-ink-secondary tabular-nums">
          {diff}
        </span>
      ))}
    </div>
  );
}
