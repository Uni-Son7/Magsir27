import { motion } from "motion/react";
import { EASE_SILK, revealTrigger } from "../../utils/motion";

export default function MaskedText({ children, className = "", delay = 0, play }) {
  const variants = {
    hidden: { y: "110%" },
    visible: { y: "0%", transition: { duration: 1.3, delay, ease: EASE_SILK } },
  };

  return (
    <span className="block overflow-hidden py-[0.12em]">
      <motion.span className={`block ${className}`} variants={variants} {...revealTrigger(play, 0.8)}>
        {children}
      </motion.span>
    </span>
  );
}
