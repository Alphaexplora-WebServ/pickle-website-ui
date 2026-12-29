/** The court, net and flight path from the Rally Place badge. */
export const MarkShape = ({ flat = false }: { flat?: boolean }) => (
  <g>
    <rect x="-71" y="-45" width="142" height="90" rx="6.5" fill={flat ? 'currentColor' : '#387667'} />
    <path d="M-61.7-35.8H61.7V35.4H-61.7Z" fill="#d9ffff" />
    <path d="M-61.7-.2H61.7" stroke="#387667" strokeWidth="3.2" />
    <path d="M-19-35.8H19V35.4H-19Z" fill="#d15d44" />
    <path d="M0-52V52" stroke="#e3d3cc" strokeWidth="5" strokeLinecap="round" />
    <path d="M-52.3 60.3C-38 22-22-22 1-52 14-68 28-70 44.5-66.3" fill="none" stroke="#d5a336" strokeWidth="3.6" strokeLinecap="round" strokeDasharray="4 7.4" />
    <circle cx="56.8" cy="-64" r="12" fill="#d5a336" />
  </g>
);

/** The Rally Place badge. */
export const Mark = ({ className = '' }: { className?: string }) => (
  <svg viewBox="-114 -114 228 228" className={className} aria-hidden="true">
    <circle r="113.6" fill="#244151" />
    <circle r="101.8" fill="none" stroke="#d5a336" strokeWidth="4.8" />
    <MarkShape />
  </svg>
);
