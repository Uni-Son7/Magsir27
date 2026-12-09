import { motion } from "motion/react";
import { EASE_SILK, revealTrigger } from "../../utils/motion";

export default function Reveal({ children, className = "", delay = 0, y = 28, play, amount }) {
  const variants = {
    hidden: { opacity: 0, y },
    visible: { opacity: 1, y: 0, transition: { duration: 1.1, delay, ease: EASE_SILK } },
  };

  return (
    <motion.div className={className} variants={variants} {...revealTrigger(play, amount)}>
      {children}
    </motion.div>
  );
}
