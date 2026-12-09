import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Expand } from "lucide-react";
import { SectionHeader } from "../../components/common/Typography";
import Section from "../../components/layout/Section";
import { FONT } from "../../constants/typography";
import { GALLERY } from "../../constants/wedding";
import { EASE_SILK } from "../../utils/motion";
import Lightbox from "./Lightbox";

const LAYOUT = ["col-span-2 row-span-2", "", "row-span-2", "", "col-span-2", "col-span-2"];

const tile = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.1, delay: (index % 4) * 0.1, ease: EASE_SILK },
  }),
};

export default function Gallery() {
  const [viewer, setViewer] = useState({ index: null, direction: 0 });

  const close = useCallback(() => setViewer((current) => ({ ...current, index: null })), []);
  const step = useCallback(
    (direction) =>
      setViewer((current) => ({
        index: (current.index + direction + GALLERY.length) % GALLERY.length,
        direction,
      })),
    [],
  );
  const select = useCallback(
    (index) => setViewer((current) => ({ index, direction: index > current.index ? 1 : -1 })),
    [],
  );

  return (
    <Section id="gallery" className="bg-[#F4ECDF]">
      <SectionHeader id="gallery-title" eyebrow="Moments to Treasure" title="Our Gallery" />

      <ul className="mx-auto mt-16 grid max-w-6xl auto-rows-[9.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-4 md:auto-rows-[14rem]">
        {GALLERY.map((image, index) => (
          <motion.li
            key={image.src}
            custom={index}
            variants={tile}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className={LAYOUT[index]}
          >
            <button
              type="button"
              onClick={() => setViewer({ index, direction: 0 })}
              aria-label={`View photo: ${image.caption}`}
              className="group relative h-full w-full overflow-hidden rounded-2xl bg-[#E9DCC8] shadow-lg shadow-[#4A1420]/10 outline-none focus-visible:ring-2 focus-visible:ring-[#C2A15F] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4ECDF]"
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition duration-[1.4s] ease-out group-hover:scale-110 ${image.position}`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#3E0F1A]/75 via-[#3E0F1A]/10 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-left">
                <span className={`text-xl text-[#FBF7F0] italic sm:text-2xl ${FONT.serif}`}>{image.caption}</span>
                <Expand size={16} strokeWidth={1.4} aria-hidden="true" className="text-[#E9CF98] opacity-0 transition duration-500 group-hover:opacity-100" />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {viewer.index !== null && (
          <Lightbox images={GALLERY} index={viewer.index} direction={viewer.direction} onClose={close} onStep={step} onSelect={select} />
        )}
      </AnimatePresence>
    </Section>
  );
}
