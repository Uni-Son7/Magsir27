import { useId } from "react";
import { motion } from "motion/react";
import FloralSprig from "../../components/common/FloralSprig";
import Ornament from "../../components/common/Ornament";
import WaxSeal from "../../components/common/WaxSeal";
import { Eyebrow } from "../../components/common/Typography";
import { FONT } from "../../constants/typography";
import { WEDDING } from "../../constants/wedding";
import { EASE_CURTAIN, EASE_SILK } from "../../utils/motion";

const DUST = [
  { position: "top-[9%] left-[14%]", duration: 3.2, delay: 0.2 },
  { position: "top-[18%] left-[82%]", duration: 4.1, delay: 1.4 },
  { position: "top-[31%] left-[7%]", duration: 3.6, delay: 2.1 },
  { position: "top-[42%] left-[91%]", duration: 4.4, delay: 0.6 },
  { position: "top-[57%] left-[11%]", duration: 3.9, delay: 1.1 },
  { position: "top-[68%] left-[86%]", duration: 3.3, delay: 2.6 },
  { position: "top-[79%] left-[22%]", duration: 4.6, delay: 0.9 },
  { position: "top-[88%] left-[72%]", duration: 3.7, delay: 1.8 },
  { position: "top-[24%] left-[30%] hidden sm:block", duration: 4.2, delay: 2.4 },
  { position: "top-[63%] left-[68%] hidden sm:block", duration: 3.5, delay: 0.4 },
  { position: "top-[13%] left-[58%] hidden sm:block", duration: 4.8, delay: 3 },
  { position: "top-[84%] left-[42%] hidden sm:block", duration: 3.4, delay: 1.6 },
];

const panel = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
  exit: (side) => ({
    x: side === "left" ? "-101%" : "101%",
    transition: { duration: 1.7, delay: 0.55, ease: EASE_CURTAIN },
  }),
};

const content = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
  exit: {},
};

const rise = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.3, ease: EASE_SILK } },
  exit: { opacity: 0, y: -14, filter: "blur(4px)", transition: { duration: 0.5, ease: EASE_SILK } },
};

const arch = {
  hidden: { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
  visible: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 2, ease: EASE_SILK } },
  exit: { opacity: 0, scale: 1.04, transition: { duration: 0.7, ease: EASE_SILK } },
};

const ribbon = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: { scaleX: 1, opacity: 1, transition: { duration: 1.4, ease: EASE_SILK } },
  exit: (side) => ({
    x: side === "left" ? "-110%" : "110%",
    opacity: 0,
    transition: { duration: 1.1, ease: EASE_CURTAIN },
  }),
};

const seal = {
  hidden: { opacity: 0, scale: 1.6, rotate: -20 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { type: "spring", stiffness: 120, damping: 12 } },
  exit: { opacity: 0, scale: 1.4, rotate: 14, transition: { duration: 0.55, ease: EASE_SILK } },
};

const burst = {
  hidden: { opacity: 0 },
  visible: { opacity: 0 },
  exit: { opacity: [0, 0.85, 0], scale: [0.6, 1.2, 1.6], transition: { duration: 1.9, delay: 0.35, times: [0, 0.4, 1] } },
};

function Lattice({ side }) {
  const id = useId();

  return (
    <svg aria-hidden="true" className={`absolute inset-y-0 h-full w-[200%] text-[#D9BC82] opacity-[0.09] ${side === "left" ? "left-0" : "right-0"}`}>
      <defs>
        <pattern id={id} width="46" height="46" patternUnits="userSpaceOnUse">
          <path d="M23 3L43 23L23 43L3 23Z" fill="none" stroke="currentColor" strokeWidth="0.7" />
          <path d="M23 13L33 23L23 33L13 23Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="23" cy="23" r="1.6" fill="currentColor" />
          <circle cx="0" cy="0" r="1.2" fill="currentColor" />
          <circle cx="46" cy="0" r="1.2" fill="currentColor" />
          <circle cx="0" cy="46" r="1.2" fill="currentColor" />
          <circle cx="46" cy="46" r="1.2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function Panel({ side }) {
  const isLeft = side === "left";

  return (
    <motion.div custom={side} variants={panel} className={`absolute inset-y-0 w-1/2 overflow-hidden ${isLeft ? "left-0" : "right-0"}`}>
      <div
        className={`absolute inset-y-0 w-[200%] bg-[radial-gradient(ellipse_at_center,#74222F_0%,#4A1420_52%,#2A0911_100%)] ${isLeft ? "left-0" : "right-0"}`}
      />
      <Lattice side={side} />
      <div
        className={`absolute inset-y-4 border-y border-[#C2A15F]/40 sm:inset-y-6 ${isLeft ? "right-0 left-4 border-l sm:left-6" : "right-4 left-0 border-r sm:right-6"}`}
      />
      <div
        className={`absolute inset-y-6 border-y border-[#C2A15F]/20 sm:inset-y-8 ${isLeft ? "right-0 left-6 border-l sm:left-8" : "right-6 left-0 border-r sm:right-8"}`}
      />
      <FloralSprig
        className={`absolute bottom-6 h-40 w-40 text-[#C2A15F]/60 sm:h-72 sm:w-72 short:h-36 short:w-36 ${isLeft ? "left-6" : "right-6 -scale-x-100"}`}
        petalClassName="fill-[#9A3344]"
        play
      />
      <FloralSprig
        className={`absolute top-6 h-28 w-28 text-[#C2A15F]/45 sm:h-48 sm:w-48 [@media(max-height:680px)]:hidden ${isLeft ? "left-6 -scale-y-100" : "right-6 -scale-100"}`}
        petalClassName="fill-[#9A3344]"
        play
      />
    </motion.div>
  );
}

function FoilName({ children }) {
  return (
    <motion.span
      className="inline-block bg-[linear-gradient(100deg,#C9A866_0%,#E9CF98_30%,#FFF6DF_48%,#E9CF98_62%,#B8924E_100%)] bg-[length:250%_100%] bg-clip-text px-4 pb-2 text-transparent"
      initial={{ backgroundPosition: "100% 0%" }}
      animate={{ backgroundPosition: ["100% 0%", "0% 0%"] }}
      transition={{ duration: 2.6, delay: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

function Ribbon({ side }) {
  const isLeft = side === "left";

  return (
    <motion.span
      aria-hidden="true"
      custom={side}
      variants={ribbon}
      className={`absolute top-12 h-3 w-[50vw] -translate-y-1/2 border-y border-[#FFF1CF]/40 bg-gradient-to-b from-[#E9CF98] via-[#B8924E] to-[#7A5A24] shadow-[0_4px_10px_rgba(0,0,0,0.35)] sm:top-14 short:top-8 ${isLeft ? "right-1/2 origin-right" : "left-1/2 origin-left"}`}
    />
  );
}

export default function EnvelopeCover({ onOpen }) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Wedding invitation of ${WEDDING.groom} and ${WEDDING.bride}`}
      className="fixed inset-0 z-[70] overflow-hidden"
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Panel side="left" />
      <Panel side="right" />

      <motion.div
        aria-hidden="true"
        variants={burst}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,246,223,0.95)_0%,rgba(233,207,152,0.45)_30%,transparent_65%)]"
      />

      <motion.div variants={content} className="absolute inset-0 flex items-center justify-center px-5">
        {DUST.map((dust) => (
          <motion.span
            key={dust.position}
            aria-hidden="true"
            className={`absolute h-1 w-1 rounded-full bg-[#FFF1CF] shadow-[0_0_8px_2px_rgba(233,207,152,0.7)] ${dust.position}`}
            animate={{ opacity: [0, 1, 0], scale: [0.4, 1, 0.4] }}
            transition={{ duration: dust.duration, delay: dust.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        <div className="relative flex h-[min(86dvh,44rem)] w-[min(88vw,27rem)] flex-col items-center justify-center px-6 pt-[18%] pb-8 text-center sm:px-10 short:w-[min(80vw,32rem)] short:pt-10 short:pb-4">
          <motion.div variants={arch} aria-hidden="true" className="absolute inset-0">
            <div className="absolute inset-0 rounded-t-full border border-[#D9BC82]/60 bg-[#2A0911]/25 shadow-[inset_0_0_80px_rgba(217,188,130,0.1)]" />
            <div className="absolute inset-2.5 rounded-t-full border border-[#D9BC82]/25" />
            <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border border-[#D9BC82]/70 bg-[#4A1420]" />
            <span className="absolute -top-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rotate-45 bg-[#E9CF98]" />
          </motion.div>

          <motion.div variants={rise} className="relative">
            <Eyebrow className="text-[0.58rem] whitespace-nowrap text-[#D9BC82] [letter-spacing:0.3em] sm:text-xs sm:[letter-spacing:0.42em]">The Wedding Invitation of</Eyebrow>
          </motion.div>

          <motion.h2
            variants={rise}
            className={`relative mt-4 text-[3.4rem] leading-[1.1] sm:mt-6 sm:text-7xl [@media(max-height:680px)]:text-5xl short:mt-2 short:flex short:items-baseline short:justify-center short:text-4xl ${FONT.script}`}
          >
            <FoilName>{WEDDING.groom}</FoilName>
            <span className={`block text-2xl text-[#D9BC82] italic sm:text-3xl short:text-xl ${FONT.serif}`}>&amp;</span>
            <FoilName>{WEDDING.bride}</FoilName>
          </motion.h2>

          <motion.div variants={rise} className="relative mt-2 short:hidden">
            <Ornament play className="text-[#D9BC82]/80" />
          </motion.div>

          <motion.div variants={rise} className="relative mt-3 flex flex-col items-center gap-1.5 short:mt-1 short:gap-1">
            <p className={`text-xl tracking-[0.28em] text-[#F4ECDF] uppercase sm:text-2xl short:text-lg ${FONT.serif}`}>{WEDDING.dateLabel}</p>
            <p className="flex flex-col items-center gap-1 text-[0.6rem] tracking-[0.32em] text-[#D9BC82]/85 uppercase sm:flex-row sm:gap-3 sm:text-[0.65rem]">
              <span>{WEDDING.venue.name}</span>
              <span aria-hidden="true" className="hidden h-1 w-1 rotate-45 bg-[#D9BC82]/70 sm:block" />
              <span>{WEDDING.venue.location}</span>
            </p>
          </motion.div>

          <div className="relative mt-8 flex flex-col items-center sm:mt-10 [@media(max-height:680px)]:mt-5 short:mt-3">
            <Ribbon side="left" />
            <Ribbon side="right" />
            <motion.button
              type="button"
              onClick={onOpen}
              autoFocus
              variants={seal}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              className="group relative flex flex-col items-center gap-4 rounded-full short:gap-2 outline-none focus-visible:ring-2 focus-visible:ring-[#E9CF98] focus-visible:ring-offset-8 focus-visible:ring-offset-[#4A1420]"
            >
              <span className="relative">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-[#E9CF98]/70"
                  animate={{ scale: [1, 1.6], opacity: [0.8, 0] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                />
                <span aria-hidden="true" className="absolute inset-2 rounded-full bg-[#E9CF98]/25 blur-xl" />
                <WaxSeal className="h-24 w-24 sm:h-28 sm:w-28 short:h-16 short:w-16" />
              </span>
              <span className="flex flex-col items-center gap-1.5">
                <span className="text-[0.7rem] font-medium tracking-[0.45em] text-[#F4ECDF] uppercase transition-colors group-hover:text-[#E9CF98]">
                  Open Invitation
                </span>
                <motion.span
                  aria-hidden="true"
                  className="h-px w-16 bg-gradient-to-r from-transparent via-[#E9CF98] to-transparent"
                  animate={{ scaleX: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
