import { motion } from "motion/react";
import { ArrowUp, CalendarHeart, MapPin } from "lucide-react";
import FloatingPetals from "../../components/animations/FloatingPetals";
import Reveal from "../../components/animations/Reveal";
import WordReveal from "../../components/animations/WordReveal";
import FloralSprig from "../../components/common/FloralSprig";
import Ornament from "../../components/common/Ornament";
import Section from "../../components/layout/Section";
import { FONT } from "../../constants/typography";
import { WEDDING } from "../../constants/wedding";
import { EASE_SILK } from "../../utils/motion";

const ring = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1, transition: { duration: 2.2, ease: EASE_SILK } },
};

export default function Closing() {
  return (
    <Section id="closing" className="flex min-h-dvh flex-col items-center justify-center bg-[#3E0F1A] pb-[max(10rem,calc(8rem+env(safe-area-inset-bottom)))] text-center sm:pb-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_40%,rgba(217,188,130,0.16),transparent_60%)]" />
      <FloatingPetals tone="fill-[#D9BC82]/60" />
      <FloralSprig className="absolute top-0 -left-12 -z-10 h-48 w-48 -scale-y-100 text-[#C2A15F]/40 sm:h-72 sm:w-72 lg:h-80 lg:w-80" petalClassName="fill-[#8E2A3A]" />
      <FloralSprig className="absolute -right-12 bottom-0 -z-10 h-48 w-48 -scale-x-100 text-[#C2A15F]/40 sm:h-72 sm:w-72 lg:h-80 lg:w-80" petalClassName="fill-[#8E2A3A]" />

      <motion.div
        aria-hidden="true"
        className="relative flex h-28 w-28 items-center justify-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
      >
        <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full text-[#D9BC82]" fill="none" stroke="currentColor" strokeWidth="1">
          <motion.circle cx="56" cy="56" r="54" variants={ring} />
          <motion.circle cx="56" cy="56" r="48" variants={ring} className="opacity-50" />
        </svg>
        <motion.span
          className={`text-4xl text-[#E9CF98] ${FONT.script}`}
          variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { duration: 1.2, delay: 0.8, ease: EASE_SILK } } }}
        >
          {WEDDING.groom[0]}&amp;{WEDDING.bride[0]}
        </motion.span>
      </motion.div>

      <WordReveal
        as="h2"
        id="closing-title"
        text="Your Presence Will Make Our Celebration Even More Special."
        className={`mx-auto mt-10 max-w-3xl text-4xl leading-tight font-light text-[#FBF7F0] sm:text-5xl md:text-6xl ${FONT.serif}`}
      />

      <Reveal delay={0.3}>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[#F4ECDF]/80 sm:text-lg">
          We would be truly honoured to celebrate this beautiful beginning with you, surrounded by love, laughter and the people who mean the most to us.
        </p>
      </Reveal>

      <Ornament className="mt-10 text-[#D9BC82]" />

      <Reveal delay={0.2} className="mt-10">
        <p className={`text-2xl text-[#D9BC82] italic ${FONT.serif}`}>With Love,</p>
        <p className={`mt-3 flex flex-col items-center gap-1 text-5xl text-[#FBF7F0] sm:flex-row sm:gap-4 sm:text-6xl ${FONT.script}`}>
          <span>{WEDDING.groom}</span>
          <span className={`text-2xl text-[#D9BC82] italic ${FONT.serif}`}>&amp;</span>
          <span>{WEDDING.bride}</span>
        </p>
      </Reveal>

      <Reveal delay={0.3} className="mt-10 flex flex-col items-center gap-3 text-xs tracking-[0.3em] text-[#E9CF98] uppercase sm:flex-row sm:gap-8">
        <span className="flex items-center gap-2">
          <CalendarHeart size={16} strokeWidth={1.3} aria-hidden="true" />
          {WEDDING.dateLabel}
        </span>
        <span className="flex items-center gap-2">
          <MapPin size={16} strokeWidth={1.3} aria-hidden="true" className="shrink-0" />
          <span className="text-left sm:text-center">
            {WEDDING.venue.name}, {WEDDING.venue.location}
          </span>
        </span>
      </Reveal>

      <Reveal delay={0.4} className="mt-14">
        <a
          href="#welcome"
          className="inline-flex items-center gap-2 rounded-full border border-[#D9BC82]/40 px-6 py-3 text-[0.65rem] tracking-[0.35em] text-[#F4ECDF] uppercase transition hover:border-[#D9BC82] hover:text-[#E9CF98] focus-visible:ring-2 focus-visible:ring-[#E9CF98] focus-visible:outline-none"
        >
          <ArrowUp size={14} strokeWidth={1.4} aria-hidden="true" />
          Back to the Beginning
        </a>
      </Reveal>
    </Section>
  );
}
