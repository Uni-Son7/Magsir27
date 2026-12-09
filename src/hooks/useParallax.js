import { useReducedMotion, useScroll, useTransform } from "motion/react";

export function useParallax(target, [from, to], offset = ["start end", "end start"]) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset });
  return useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ["0%", "0%"] : [`${from}%`, `${to}%`]);
}
