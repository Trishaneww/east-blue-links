import type { SVGProps } from 'react';

export function CheersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <CountdownIconFrame {...props}>
      <path d="M6 3h4.5l-.6 6.2a1.6 1.6 0 0 1-3.2 0z" />
      <path d="M8.2 10.8V19M6 19.5h4.4" />
      <path d="M14.2 4.2l4.3 1.4-2 6a1.6 1.6 0 0 1-3-1z" />
      <path d="M14.9 11.9l-2 6.9M11.4 19.2l3.9 1.1" />
      <path d="M18.5 1.5v1.2M20.6 3.2l-1 .5M16.6 2.2l.6.8" />
    </CountdownIconFrame>
  );
}

export function SpadeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <CountdownIconFrame {...props}>
      <path d="M12 3C9 7 5 9.5 5 13a3.5 3.5 0 0 0 6 2.4L10 20h4l-1-4.6A3.5 3.5 0 0 0 19 13c0-3.5-4-6-7-10z" />
    </CountdownIconFrame>
  );
}

export function CalendarEndIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <CountdownIconFrame {...props}>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </CountdownIconFrame>
  );
}

function CountdownIconFrame({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}
