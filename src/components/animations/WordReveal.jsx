import { motion } from "motion/react";
import { EASE_SILK, revealTrigger } from "../../utils/motion";

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const word = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(6px)" },
  visible: { opacity: 1, y: "0em", filter: "blur(0px)", transition: { duration: 0.9, ease: EASE_SILK } },
};

export default function WordReveal({ text, as = "p", className = "", id }) {
  const Tag = motion[as];

  return (
    <Tag id={id} className={className} variants={container} {...revealTrigger(undefined, 0.5)}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((item, index) => (
        <motion.span key={`${item}-${index}`} aria-hidden="true" className="inline-block whitespace-pre" variants={word}>
          {`${item} `}
        </motion.span>
      ))}
    </Tag>
  );
}
