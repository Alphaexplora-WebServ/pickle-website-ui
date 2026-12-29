import { ballHoles } from '../../utils/ballHoles';

export const BallHoles = ({ radius }: { radius: number }) => (
  <>
    {ballHoles(radius).map(({ cx, cy, depth, size, angle }) => (
      <g key={`${cx}:${cy}`} transform={`translate(${cx} ${cy}) rotate(${angle})`}>
        <ellipse rx={size * depth} ry={size} fill="#f0c766" />
        <ellipse cx={size * 0.16 * depth} rx={size * depth * 0.82} ry={size * 0.84} fill="#6b4a10" />
      </g>
    ))}
  </>
);
