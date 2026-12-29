/** A court seen from above, drawn to scale (20 ft by 44 ft, 7 ft kitchen each side). Stands in until a court has a photo. */
export const CourtArt = ({ className = '', label }: { className?: string; label?: string }) => (
  <svg viewBox="-4 -9.5 52 39" className={className} role="img" aria-label={label ?? 'Top view of a pickleball court'} preserveAspectRatio="xMidYMid slice">
    <rect x="-20" y="-20" width="90" height="70" fill="#387667" />
    <rect width="44" height="20" fill="#d9ffff" />
    <rect x="15" width="14" height="20" fill="#d15d44" />
    <path d="M0 10H15M29 10H44" stroke="#387667" strokeWidth=".35" />
    <path d="M22.3 -.6V20.6" stroke="#182d39" strokeOpacity=".3" strokeWidth=".7" />
    <path d="M22 -.8V20.8" stroke="#f6f0ee" strokeWidth=".4" strokeLinecap="round" />
  </svg>
);
