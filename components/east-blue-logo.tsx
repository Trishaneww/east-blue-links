import { cn } from "@/lib/utils";

export function EastBlueLogo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span className="flex size-7 shrink-0 items-center justify-center rounded-[7px] bg-ink">
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24">
          <polygon
            points="18.4,5.6 14.0,12.0 18.4,18.4 12.0,14.0 5.6,18.4 10.0,12.0 5.6,5.6 12.0,10.0"
            fill="#7FA3FF"
          />
          <polygon
            points="12.0,0.5 13.7,10.3 23.5,12.0 13.7,13.7 12.0,23.5 10.3,13.7 0.5,12.0 10.3,10.3"
            fill="#FFFFFF"
          />
        </svg>
      </span>
      <span className="text-body font-medium tracking-[-0.01em] text-ink">East Blue Links</span>
    </span>
  );
}
