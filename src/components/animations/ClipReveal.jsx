import { motion } from "motion/react";
import { EASE_SILK } from "../../utils/motion";

export default function ClipReveal({ children, className = "", innerClassName = "", delay = 0 }) {
  const variants = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    visible: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.5, delay, ease: EASE_SILK } },
  };

  return (
    <motion.div className={className} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
      <motion.div variants={variants} className={`relative h-full w-full overflow-hidden rounded-[inherit] ${innerClassName}`}>
        {children}
      </motion.div>
    </motion.div>
  );
}
