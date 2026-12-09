import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import FloatingPetals from "../../components/animations/FloatingPetals";
import Reveal from "../../components/animations/Reveal";
import WordReveal from "../../components/animations/WordReveal";
import FloralSprig from "../../components/common/FloralSprig";
import RevealImage from "../../components/common/RevealImage";
import { Eyebrow, SectionHeader } from "../../components/common/Typography";
import Section from "../../components/layout/Section";
import { FONT } from "../../constants/typography";
import { COUPLE, STORY_CHAPTERS } from "../../constants/wedding";

function Portrait({ person, delay }) {
  return (
    <figure className="flex flex-col items-center text-center">
      <div className="relative w-full max-w-[15rem]">
        <div aria-hidden="true" className="absolute -inset-2 rounded-t-full border border-[#C2A15F]/50 sm:-inset-3" />
        <RevealImage image={person} delay={delay} className="aspect-[3/4] w-full rounded-t-full shadow-xl shadow-[#4A1420]/10" />
      </div>
      <Reveal delay={delay + 0.3}>
        <figcaption className="mt-6">
          <span className={`block text-4xl text-[#4A1420] sm:text-5xl ${FONT.script}`}>{person.name}</span>
          <Eyebrow as="span" className="mt-2 text-[#8A6A2E]">
            {person.role}
          </Eyebrow>
        </figcaption>
      </Reveal>
    </figure>
  );
}

function Chapter({ chapter, index }) {
  const isReversed = index % 2 === 1;

  return (
    <li className="relative grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <span
        aria-hidden="true"
        className="absolute top-0 left-1/2 hidden h-3 w-3 -translate-x-1/2 rotate-45 border border-[#C2A15F] bg-[#F4ECDF] md:top-1/2 md:block"
      />
      <RevealImage
        image={chapter.image}
        className={`aspect-[4/5] w-full rounded-[2rem] shadow-xl shadow-[#4A1420]/10 ${isReversed ? "md:order-2" : ""}`}
      />
      <Reveal className={`text-center md:text-left ${isReversed ? "md:text-right" : ""}`}>
        <Eyebrow>{chapter.eyebrow}</Eyebrow>
        <h3 className={`mt-4 text-4xl font-light text-[#4A1420] sm:text-5xl ${FONT.serif}`}>{chapter.title}</h3>
        <p className="mt-5 text-base leading-relaxed text-[#6B5648] sm:text-lg">{chapter.text}</p>
      </Reveal>
    </li>
  );
}

export default function LoveStory() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 30, restDelta: 0.001 });

  return (
    <Section id="story" className="bg-[#F4ECDF]">
      <FloatingPetals />
      <FloralSprig className="absolute top-4 -right-16 -z-10 h-44 w-44 -scale-x-100 text-[#C2A15F]/50 sm:h-72 sm:w-72" />

      <SectionHeader id="story-title" eyebrow="Two Hearts, One Journey" title="Our Love Story" />

      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 items-start gap-6 sm:gap-10 md:mt-20 md:grid-cols-[1fr_auto_1fr]">
        <Portrait person={COUPLE[0]} delay={0} />
        <Reveal delay={0.4} className="hidden self-center md:block">
          <span aria-hidden="true" className={`text-6xl text-[#C2A15F] italic ${FONT.serif}`}>
            &amp;
          </span>
        </Reveal>
        <Portrait person={COUPLE[1]} delay={0.2} />
      </div>

      <WordReveal
        text="Two souls, one beautiful story, still being written one chapter at a time."
        className={`mx-auto mt-20 max-w-3xl text-center text-3xl leading-snug font-light text-[#4A1420] italic sm:text-4xl md:mt-28 ${FONT.serif}`}
      />

      <div ref={timelineRef} className="relative mx-auto mt-20 max-w-5xl md:mt-28">
        <div aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#C2A15F]/20 md:block" />
        <motion.div
          aria-hidden="true"
          className="absolute inset-y-0 left-1/2 hidden w-px origin-top -translate-x-1/2 bg-[#C2A15F] md:block"
          style={{ scaleY: lineScale }}
        />
        <ol className="flex flex-col gap-20 md:gap-28">
          {STORY_CHAPTERS.map((chapter, index) => (
            <Chapter key={chapter.title} chapter={chapter} index={index} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
