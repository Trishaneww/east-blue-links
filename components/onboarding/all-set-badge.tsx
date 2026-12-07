const RHUMB_LINE_ENDS = [
  [120, 60], [115.4, 83], [102.4, 102.4], [83, 115.4], [60, 120], [37, 115.4], [17.6, 102.4], [4.6, 83],
  [0, 60], [4.6, 37], [17.6, 17.6], [37, 4.6], [60, 0], [83, 4.6], [102.4, 17.6], [115.4, 37],
];

export function AllSetBadge() {
  return (
    <svg aria-hidden="true" width="120" height="120" viewBox="0 0 120 120">
      <g stroke="#DCE5F4" strokeWidth="0.8">
        {RHUMB_LINE_ENDS.map(([x, y]) => (
          <line key={`${x}-${y}`} x1="60" y1="60" x2={x} y2={y} />
        ))}
      </g>
      <circle cx="60" cy="60" r="38" className="fill-brand" />
      <path d="M44 61l11 11 22-24" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
