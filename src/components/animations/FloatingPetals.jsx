import { useRef } from "react";
import { motion, useInView } from "motion/react";

const PETALS = [
  { position: "left-[6%]", size: "h-4 w-3", duration: 19, delay: 0, drift: 40 },
  { position: "left-[18%] hidden sm:block", size: "h-5 w-4", duration: 24, delay: 6, drift: -50 },
  { position: "left-[31%]", size: "h-3 w-2.5", duration: 17, delay: 3, drift: 30 },
  { position: "left-[46%] hidden sm:block", size: "h-4 w-3", duration: 22, delay: 9, drift: -36 },
  { position: "left-[58%]", size: "h-5 w-4", duration: 26, delay: 1.5, drift: 54 },
  { position: "left-[70%] hidden sm:block", size: "h-3 w-2.5", duration: 18, delay: 11, drift: -28 },
  { position: "left-[82%]", size: "h-4 w-3", duration: 21, delay: 4.5, drift: 44 },
  { position: "left-[93%] hidden sm:block", size: "h-3 w-2.5", duration: 25, delay: 8, drift: -40 },
];

export default function FloatingPetals({ tone = "fill-[#E4BDB6]" }) {
  const ref = useRef(null);
  const isInView = useInView(ref);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {isInView &&
        PETALS.map((petal) => (
          <motion.svg
            key={petal.position}
            viewBox="0 0 20 24"
            className={`absolute -top-8 opacity-70 ${petal.position} ${petal.size} ${tone}`}
            initial={{ y: 0, x: 0, rotate: 0 }}
            animate={{ y: "110vh", x: [0, petal.drift, -petal.drift / 2, petal.drift], rotate: [0, 140, 260, 360] }}
            transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
          >
            <path d="M10 0C18 6 18 18 10 24C2 18 2 6 10 0Z" />
          </motion.svg>
        ))}
    </div>
  );
}
