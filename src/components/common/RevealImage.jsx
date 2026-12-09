import { motion } from "motion/react";
import { EASE_SILK } from "../../utils/motion";
import ClipReveal from "../animations/ClipReveal";

export default function RevealImage({ image, alt = image.alt, className = "", delay = 0 }) {
  const zoom = {
    hidden: { scale: 1.25 },
    visible: { scale: 1, transition: { duration: 2.2, delay, ease: EASE_SILK } },
  };

  return (
    <ClipReveal className={className} innerClassName="bg-[#E9DCC8]" delay={delay}>
      <motion.img
        src={image.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        variants={zoom}
        className={`h-full w-full object-cover ${image.position}`}
      />
    </ClipReveal>
  );
}
