import { AnimatePresence, motion } from "motion/react";
import Reveal from "../../components/animations/Reveal";
import FloralSprig from "../../components/common/FloralSprig";
import { SectionHeader } from "../../components/common/Typography";
import Section from "../../components/layout/Section";
import { FONT } from "../../constants/typography";
import { WEDDING } from "../../constants/wedding";
import { useCountdown } from "../../hooks/useCountdown";
import { EASE_SILK } from "../../utils/motion";

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

const DAY_NUMBER = Number.parseInt(WEDDING.dateLabel.replace(/\D+/g, ""), 10);

function AnimatedNumber({ value }) {
  const display = String(value).padStart(2, "0");

  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={display}
          className="inline-block tabular-nums"
          initial={{ y: "70%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: EASE_SILK }}
        >
          {display}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Timer({ remaining }) {
  return (
    <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-4 sm:gap-6 md:grid-cols-4">
      {UNITS.map((unit, index) => (
        <Reveal key={unit.key} delay={index * 0.12}>
          <div className="relative flex flex-col-reverse items-center gap-3 rounded-t-full border border-[#C2A15F]/35 bg-[#FBF7F0]/[0.04] px-4 pt-12 pb-8 backdrop-blur-sm sm:pt-14">
            <dt className="text-[0.72rem] tracking-[0.35em] text-[#D9BC82] uppercase sm:text-xs">{unit.label}</dt>
            <dd className={`text-6xl leading-none font-light text-[#FBF7F0] sm:text-7xl ${FONT.serif}`} aria-live={unit.key === "days" ? "polite" : "off"}>
              <AnimatedNumber value={remaining[unit.key]} />
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}

export default function Countdown() {
  const remaining = useCountdown(WEDDING.dateTime);

  return (
    <Section id="countdown" className="bg-[#2B1D18]">
      {Number.isFinite(DAY_NUMBER) && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 text-[16rem] leading-none font-light text-[#C2A15F]/[0.06] select-none sm:text-[26rem] ${FONT.serif}`}
        >
          {DAY_NUMBER}
        </span>
      )}
      <FloralSprig className="absolute -bottom-4 -left-10 -z-10 h-36 w-36 text-[#C2A15F]/30 sm:h-80 sm:w-80" petalClassName="fill-[#6E1F2F]" />
      <FloralSprig className="absolute -top-4 -right-10 -z-10 h-36 w-36 -scale-100 text-[#C2A15F]/30 sm:h-80 sm:w-80" petalClassName="fill-[#6E1F2F]" />

      <SectionHeader id="countdown-title" eyebrow="Until We Say I Do" title="Counting Down to Forever" dark />

      <Reveal delay={0.2}>
        <p className={`mt-6 text-center text-xl text-[#E9CF98] italic ${FONT.serif}`}>
          {WEDDING.dateLabel} · {WEDDING.gregorianLabel}
        </p>
      </Reveal>

      {remaining === null && (
        <Reveal>
          <p className={`mx-auto mt-14 max-w-xl text-center text-2xl text-[#F4ECDF] italic ${FONT.serif}`}>
            Every moment brings us closer to {WEDDING.dateLabel}.
          </p>
        </Reveal>
      )}

      {remaining?.isComplete && (
        <Reveal>
          <p className={`mt-14 text-center text-6xl text-[#E9CF98] sm:text-7xl ${FONT.script}`}>Today, we say I do</p>
        </Reveal>
      )}

      {remaining && !remaining.isComplete && <Timer remaining={remaining} />}
    </Section>
  );
}
