import { motion } from "motion/react";
import { EASE_SILK } from "../../utils/motion";

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 2, delay: 0.4, ease: EASE_SILK } },
};

const PATHS = [
  "M6 90V30C6 16 16 6 30 6H90",
  "M16 64V36C16 24 24 16 36 16H64",
  "M30 30C30 22 22 22 22 30C22 40 40 40 40 26C40 12 20 12 14 22",
  "M30 30C22 30 22 22 30 22C40 22 40 40 26 40C12 40 12 20 22 14",
];

export default function CornerOrnament({ className = "" }) {
  return (
    <motion.svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      className={`pointer-events-none absolute h-14 w-14 text-[#C2A15F] sm:h-20 sm:w-20 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {PATHS.map((d) => (
        <motion.path key={d} d={d} variants={draw} />
      ))}
    </motion.svg>
  );
}
