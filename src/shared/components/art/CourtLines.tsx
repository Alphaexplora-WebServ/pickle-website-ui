import { courtGeometry } from '../../utils/courtGeometry';

/** Hairline court seen in perspective, used as a quiet backdrop. */
export const CourtLines = ({ className = '' }: { className?: string }) => {
  const court = courtGeometry(330, 900, 20, 460, 500);
  return (
    <svg viewBox="0 0 1000 480" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <path d={`${court.outline}${court.lines}M${court.net.leftX},${court.net.y}H${court.net.rightX}`} fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
};
