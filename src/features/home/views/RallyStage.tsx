import { motion } from 'framer-motion';
import type { useRallyViewModel } from '../viewModels/useRallyViewModel';
import { BallHoles } from '../../../shared/components/art/BallHoles';
import { MarkShape } from '../../../shared/components/art/Mark';

/** One shape that turns from ball to paddle to court, with the details of each fading in. */
export const RallyStage = ({ vm }: { vm: ReturnType<typeof useRallyViewModel> }) => {
  const { net, kitchen, outline, lines } = vm.court;
  const netPath = `M${net.leftX},${net.y - 28}Q${net.center},${net.y - 24} ${net.rightX},${net.y - 28}`;
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full max-w-xl" role="img" aria-label="A ball that turns into a paddle and then a court as you scroll">
      <defs>
        <linearGradient id="rally-light" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#182d39" stopOpacity="0.4" />
        </linearGradient>
        <pattern id="rally-weave" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="3" height="3" fill="#fff" opacity="0.09" /><rect x="3" y="3" width="3" height="3" fill="#000" opacity="0.22" />
        </pattern>
        <pattern id="rally-mesh" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M6,0H0V6" fill="none" stroke="#182d39" strokeWidth="1" /></pattern>
      </defs>
      <motion.path d={vm.path} initial={{ d: vm.startPath }} fill={vm.color} stroke="#182d39" strokeWidth="3" strokeLinejoin="round" />
      <motion.path d={vm.path} initial={{ d: vm.startPath }} fill="url(#rally-light)" />
      <motion.g style={{ opacity: vm.ballDetail }}>
        <g transform="translate(200 200) scale(1.57)"><BallHoles radius={100} /></g>
      </motion.g>
      <motion.g style={{ opacity: vm.paddleDetail }}>
        <path d="M200,27C290,26 318,40 318,145C318,213 285,240 228,268H172C115,240 82,213 82,145C82,40 110,26 200,27Z" fill="url(#rally-weave)" stroke="#d5a336" strokeWidth="4" />
        <g transform="translate(200 128) scale(0.95)"><MarkShape /></g>
        <path d="M173,296L227,282M173,320L227,306M172,344L228,330M172,368L226,354M172,277H228" stroke="#f6f0ee" strokeWidth="4" />
      </motion.g>
      <motion.g style={{ opacity: vm.courtDetail }}>
        <path d={outline} fill="#c9f1f4" />
        <path d={kitchen} fill="#d15d44" />
        <path d={`${outline}${lines}`} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
        <path d={`${netPath}V${net.y}H${net.leftX}Z`} fill="url(#rally-mesh)" opacity="0.85" />
        <path d={netPath} fill="none" stroke="#fff" strokeWidth="4.5" />
        <path d={`M${net.leftX},${net.y - 32}V${net.y + 2}M${net.rightX},${net.y - 32}V${net.y + 2}`} stroke="#182d39" strokeWidth="5" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};
