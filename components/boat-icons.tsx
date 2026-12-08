import type { SVGProps } from "react";

export function BoatArrivingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <BoatIconFrame {...props}>
      <path d="M5 15.5h10.5l-2 3.5H7z" />
      <path d="M10 15.5V6l4 7.5h-4" />
      <path d="M2 12.5h2M1 16h2.2" />
      <path d="M20.5 5v14M18.5 9h2" />
    </BoatIconFrame>
  );
}

export function BoatLeavingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <BoatIconFrame {...props}>
      <path d="M3.5 5v14M3.5 9h2" />
      <path d="M10 15.5h10.5l-2 3.5H12z" />
      <path d="M15 15.5V6l4 7.5h-4" />
      <path d="M6.5 12.5h2M6 16h2.2" />
    </BoatIconFrame>
  );
}

function BoatIconFrame({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
      <path d="M3 22c1.4 0 1.9-.8 3.2-.8s1.8.8 3.2.8 1.9-.8 3.2-.8 1.8.8 3.2.8 1.9-.8 3.2-.8" />
    </svg>
  );
}
