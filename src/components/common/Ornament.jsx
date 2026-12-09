import { motion } from "motion/react";
import { EASE_SILK, revealTrigger } from "../../utils/motion";

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 1.8, ease: EASE_SILK } },
};

const PATHS = [
  "M4 16H78",
  "M156 16H232",
  "M78 16C88 16 92 6 100 6C108 6 108 16 100 16",
  "M158 16C148 16 144 6 136 6C128 6 128 16 136 16",
  "M118 4L130 16L118 28L106 16Z",
  "M118 10L124 16L118 22L112 16Z",
];

export default function Ornament({ className = "text-[#C2A15F]", play }) {
  return (
    <motion.svg
      viewBox="0 0 236 32"
      aria-hidden="true"
      className={`mx-auto h-6 w-44 sm:w-56 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      {...revealTrigger(play, 0.6)}
    >
      {PATHS.map((d) => (
        <motion.path key={d} d={d} variants={draw} />
      ))}
    </motion.svg>
  );
}
