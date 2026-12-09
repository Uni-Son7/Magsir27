import { motion } from "motion/react";
import FloatingPetals from "../../components/animations/FloatingPetals";
import Reveal from "../../components/animations/Reveal";
import CornerOrnament from "../../components/common/CornerOrnament";
import FloralSprig from "../../components/common/FloralSprig";
import Ornament from "../../components/common/Ornament";
import { Eyebrow } from "../../components/common/Typography";
import Section from "../../components/layout/Section";
import { FONT } from "../../constants/typography";
import { WEDDING } from "../../constants/wedding";
import { EASE_SILK } from "../../utils/motion";

const card = {
  hidden: { opacity: 0, rotateX: 22, y: 80 },
  visible: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 1.6, ease: EASE_SILK } },
};

function Detail({ label, children }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span className={`text-xl text-[#8A6A2E] italic ${FONT.serif}`}>{label}</span>
      {children}
    </div>
  );
}

export default function Invitation() {
  return (
    <Section id="invitation" className="bg-[#4A1420] [perspective:1600px]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,rgba(217,188,130,0.18),transparent_60%)]" />
      <FloatingPetals tone="fill-[#D9BC82]/60" />
      <FloralSprig className="absolute -top-6 -left-14 -z-10 h-40 w-40 -scale-y-100 text-[#C2A15F]/40 sm:h-72 sm:w-72" petalClassName="fill-[#8E2A3A]" />
      <FloralSprig className="absolute -right-14 -bottom-6 -z-10 h-40 w-40 -scale-x-100 text-[#C2A15F]/40 sm:h-72 sm:w-72" petalClassName="fill-[#8E2A3A]" />

      <Reveal className="text-center">
        <Eyebrow className="text-[#D9BC82]">You Are Cordially Invited</Eyebrow>
      </Reveal>

      <motion.article
        aria-labelledby="invitation-title"
        variants={card}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative mx-auto mt-12 max-w-2xl rounded-sm bg-[#FBF7F0] px-6 py-16 text-center shadow-2xl shadow-black/40 sm:px-14 sm:py-20"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-[#C2A15F]/60 sm:inset-5" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-5 border border-[#C2A15F]/30 sm:inset-7" />
        <CornerOrnament className="top-4 left-4 sm:top-6 sm:left-6" />
        <CornerOrnament className="top-4 right-4 -scale-x-100 sm:top-6 sm:right-6" />
        <CornerOrnament className="bottom-4 left-4 -scale-y-100 sm:bottom-6 sm:left-6" />
        <CornerOrnament className="right-4 bottom-4 -scale-100 sm:right-6 sm:bottom-6" />

        <Reveal delay={0.5}>
          <p className={`text-lg leading-relaxed text-[#6B5648] italic sm:text-xl ${FONT.serif}`}>
            With joyful hearts and the blessings of our families,
          </p>
        </Reveal>

        <Reveal delay={0.7}>
          <h2 id="invitation-title" className={`mt-8 text-5xl leading-[1.25] text-[#4A1420] sm:text-7xl ${FONT.script}`}>
            {WEDDING.groom}
            <span className={`block text-2xl text-[#C2A15F] italic sm:text-3xl ${FONT.serif}`}>&amp;</span>
            {WEDDING.bride}
          </h2>
        </Reveal>

        <Reveal delay={0.9}>
          <p className={`mx-auto mt-8 max-w-md text-lg leading-relaxed text-[#3A2A22] sm:text-xl ${FONT.serif}`}>
            request the honour of your presence as they unite in marriage
          </p>
        </Reveal>

        <Ornament className="mt-10 text-[#C2A15F]" />

        <Reveal delay={0.3} className="mt-10 flex flex-col gap-8">
          <Detail label="on">
            <p className={`text-3xl font-light tracking-wide text-[#4A1420] sm:text-4xl ${FONT.serif}`}>{WEDDING.dateLabel}</p>
            <p className="text-xs tracking-[0.3em] text-[#6B5648] uppercase">{WEDDING.gregorianLabel}</p>
          </Detail>
          <Detail label="at">
            <p className={`text-3xl font-light text-[#4A1420] sm:text-4xl ${FONT.serif}`}>{WEDDING.venue.name}</p>
            <p className="text-xs tracking-[0.3em] text-[#6B5648] uppercase">{WEDDING.venue.location}</p>
          </Detail>
        </Reveal>

        <Reveal delay={0.4}>
          <p className={`mt-12 text-xl text-[#8A6A2E] italic ${FONT.serif}`}>Your blessings are the greatest gift of all.</p>
        </Reveal>
      </motion.article>
    </Section>
  );
}
