import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { FONT } from "../../constants/typography";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { EASE_SILK } from "../../utils/motion";

const SWIPE_THRESHOLD = 70;

const slide = {
  enter: (direction) => ({ x: direction === 0 ? 0 : direction > 0 ? "40%" : "-40%", opacity: 0, scale: direction === 0 ? 0.92 : 1 }),
  center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.7, ease: EASE_SILK } },
  exit: (direction) => ({ x: direction > 0 ? "-40%" : direction < 0 ? "40%" : 0, opacity: 0, transition: { duration: 0.5, ease: EASE_SILK } }),
};

function NavButton({ label, onClick, children, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`flex h-12 w-12 items-center justify-center rounded-full border border-[#D9BC82]/40 bg-[#FBF7F0]/10 text-[#FBF7F0] backdrop-blur transition hover:bg-[#FBF7F0]/20 focus-visible:ring-2 focus-visible:ring-[#E9CF98] focus-visible:outline-none active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}

export default function Lightbox({ images, index, direction, onClose, onStep, onSelect }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const image = images[index];
  useBodyScrollLock(true);

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll("button");
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onStep]);

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[80] flex flex-col bg-[#1C0A0F]/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="flex items-center justify-between px-[max(1rem,env(safe-area-inset-left))] pt-[max(1rem,env(safe-area-inset-top))] pb-4 sm:p-6 short:py-2">
        <p className="text-xs tracking-[0.35em] text-[#D9BC82] uppercase" aria-live="polite">
          {index + 1} / {images.length}
        </p>
        <NavButton label="Close photo viewer" onClick={onClose}>
          <X size={20} strokeWidth={1.4} />
        </NavButton>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.figure
            key={image.src}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_THRESHOLD) onStep(1);
              if (info.offset.x > SWIPE_THRESHOLD) onStep(-1);
            }}
            className="flex h-full max-h-full cursor-grab flex-col items-center justify-center active:cursor-grabbing"
          >
            <img
              src={image.src}
              alt={image.alt}
              draggable="false"
              className="max-h-[70dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl shadow-black/50 short:max-h-[62dvh]"
            />
            <figcaption className={`mt-5 text-2xl text-[#F4ECDF] italic short:mt-2 short:text-lg ${FONT.serif}`}>{image.caption}</figcaption>
          </motion.figure>
        </AnimatePresence>

        <NavButton label="Previous photo" onClick={() => onStep(-1)} className="absolute top-1/2 left-2 -translate-y-1/2 sm:left-6">
          <ChevronLeft size={22} strokeWidth={1.4} />
        </NavButton>
        <NavButton label="Next photo" onClick={() => onStep(1)} className="absolute top-1/2 right-2 -translate-y-1/2 sm:right-6">
          <ChevronRight size={22} strokeWidth={1.4} />
        </NavButton>
      </div>

      <div className="hidden justify-center gap-3 p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:flex short:hidden">
        {images.map((item, itemIndex) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onSelect(itemIndex)}
            aria-label={`Show photo: ${item.caption}`}
            aria-current={itemIndex === index ? "true" : undefined}
            className={`h-16 w-16 overflow-hidden rounded-lg border-2 transition focus-visible:ring-2 focus-visible:ring-[#E9CF98] focus-visible:outline-none ${itemIndex === index ? "border-[#E9CF98] opacity-100" : "border-transparent opacity-50 hover:opacity-80"}`}
          >
            <img src={item.src} alt="" className={`h-full w-full object-cover ${item.position}`} />
          </button>
        ))}
      </div>
    </motion.div>,
    document.body,
  );
}
