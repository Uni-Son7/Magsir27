import { useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import FloatingPetals from "../../components/animations/FloatingPetals";
import MaskedText from "../../components/animations/MaskedText";
import Reveal from "../../components/animations/Reveal";
import FloralSprig from "../../components/common/FloralSprig";
import Ornament from "../../components/common/Ornament";
import { Eyebrow } from "../../components/common/Typography";
import { FONT } from "../../constants/typography";
import { WEDDING } from "../../constants/wedding";
import { useParallax } from "../../hooks/useParallax";

const HERO_OFFSET = ["start start", "end start"];

export default function Welcome({ isOpen }) {
  const ref = useRef(null);
  const contentY = useParallax(ref, [0, 35], HERO_OFFSET);
  const floralY = useParallax(ref, [0, -20], HERO_OFFSET);

  return (
    <section
      ref={ref}
      id="welcome"
      aria-labelledby="welcome-title"
      className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden bg-[#FBF7F0] px-6 py-24 text-center short:py-16"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,#F6E4DE_0%,transparent_55%)]" />
      <div aria-hidden="true" className="absolute inset-4 -z-10 border border-[#C2A15F]/25 sm:inset-8" />

      <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ y: floralY }}>
        <FloralSprig className="absolute -top-4 -left-6 h-48 w-48 -scale-y-100 text-[#C2A15F] sm:h-80 sm:w-80 short:h-36 short:w-36" play={isOpen} />
        <FloralSprig className="absolute -right-6 -bottom-4 h-52 w-52 -scale-x-100 text-[#C2A15F] sm:h-96 sm:w-96 short:h-40 short:w-40" play={isOpen} />
      </motion.div>

      {isOpen && <FloatingPetals />}

      <motion.div className="relative max-w-4xl" style={{ y: contentY }}>
        <MaskedText play={isOpen} delay={0.9}>
          <Eyebrow as="span">Together With Our Families</Eyebrow>
        </MaskedText>

        <h1 id="welcome-title" className={`mt-6 text-[#4A1420] short:mt-3 ${FONT.script}`}>
          <span className="flex flex-col items-center md:flex-row md:justify-center md:gap-6 short:flex-row short:justify-center short:gap-4">
            <MaskedText play={isOpen} delay={1.15} className="text-7xl leading-[1.2] sm:text-8xl lg:text-9xl short:text-6xl">
              {WEDDING.groom}
            </MaskedText>
            <MaskedText play={isOpen} delay={1.35} className={`text-4xl text-[#C2A15F] italic sm:text-5xl ${FONT.serif}`}>
              &amp;
            </MaskedText>
            <MaskedText play={isOpen} delay={1.55} className="text-7xl leading-[1.2] sm:text-8xl lg:text-9xl short:text-6xl">
              {WEDDING.bride}
            </MaskedText>
          </span>
        </h1>

        <MaskedText play={isOpen} delay={1.85} className={`mt-2 text-2xl font-light text-[#6B5648] italic sm:text-3xl ${FONT.serif}`}>
          Are Getting Married
        </MaskedText>

        <Ornament play={isOpen} className="mt-8 text-[#C2A15F] short:mt-4" />

        <Reveal play={isOpen} delay={2.2} className="mt-8 flex flex-col items-center gap-2 short:mt-4">
          <Eyebrow className="text-[#6B5648]">Save the Date</Eyebrow>
          <p className={`text-5xl font-light text-[#4A1420] sm:text-6xl short:text-4xl ${FONT.serif}`}>{WEDDING.dateLabel}</p>
        </Reveal>
      </motion.div>

      <Reveal play={isOpen} delay={2.6} className="absolute bottom-8 left-1/2 -translate-x-1/2 short:hidden" y={0}>
        <a
          href="#story"
          className="flex flex-col items-center gap-2 rounded-full p-2 text-[0.65rem] tracking-[0.35em] text-[#8A6A2E] uppercase outline-none focus-visible:ring-2 focus-visible:ring-[#C2A15F]"
        >
          Scroll
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
            <ChevronDown size={18} strokeWidth={1.2} />
          </motion.span>
        </a>
      </Reveal>
    </section>
  );
}
