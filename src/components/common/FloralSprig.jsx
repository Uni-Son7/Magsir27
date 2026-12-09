import { motion } from "motion/react";
import { EASE_SILK, revealTrigger } from "../../utils/motion";

const STEMS = [
  "M12 228C60 200 92 168 118 128C144 88 170 52 226 18",
  "M118 128C140 130 168 122 196 104",
];

const LEAVES = [
  { x: 57, y: 197, r: 3 },
  { x: 78, y: 178, r: -87 },
  { x: 102, y: 151, r: -10 },
  { x: 134, y: 104, r: -97 },
  { x: 156, y: 76, r: -7 },
  { x: 183, y: 49, r: -83 },
  { x: 147, y: 126, r: 29 },
  { x: 175, y: 116, r: -67 },
];

const BLOOMS = [
  { x: 226, y: 18, size: 17 },
  { x: 196, y: 104, size: 12 },
  { x: 40, y: 212, size: 8 },
];

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: (index = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: { duration: 2.4, delay: index * 0.3, ease: EASE_SILK },
  }),
};

const grow = {
  hidden: { scale: 0, opacity: 0 },
  visible: (index = 0) => ({
    scale: 1,
    opacity: 1,
    transition: { duration: 1.2, delay: 0.7 + index * 0.14, ease: EASE_SILK },
  }),
};

export default function FloralSprig({ className = "", petalClassName = "fill-[#E8C7C0]", play }) {
  return (
    <motion.svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      {...revealTrigger(play, 0.2)}
    >
      {STEMS.map((d, index) => (
        <motion.path key={d} d={d} variants={draw} custom={index} />
      ))}
      {LEAVES.map((leaf, index) => (
        <g key={`${leaf.x}-${leaf.y}`} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.r})`}>
          <motion.path
            d="M0 0C6 -9 20 -12 30 -6C20 2 8 5 0 0Z"
            className="fill-current/10"
            variants={grow}
            custom={index}
          />
        </g>
      ))}
      {BLOOMS.map((bloom, index) => (
        <g key={`${bloom.x}-${bloom.y}`} transform={`translate(${bloom.x} ${bloom.y})`}>
          <motion.g variants={grow} custom={LEAVES.length + index}>
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy={-bloom.size * 0.55}
                rx={bloom.size * 0.4}
                ry={bloom.size * 0.6}
                transform={`rotate(${angle})`}
                className={petalClassName}
              />
            ))}
            <circle r={bloom.size * 0.26} className="fill-current" />
          </motion.g>
        </g>
      ))}
    </motion.svg>
  );
}
