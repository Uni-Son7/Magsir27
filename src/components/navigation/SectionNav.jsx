import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { SECTIONS, SECTION_IDS } from "../../constants/navigation";
import { FONT } from "../../constants/typography";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useBodyScrollLock } from "../../hooks/useBodyScrollLock";
import { EASE_SILK } from "../../utils/motion";

const menuList = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } };
const menuItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_SILK } },
};

export default function SectionNav() {
  const activeId = useActiveSection(SECTION_IDS);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useBodyScrollLock(isMenuOpen);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (event) => event.key === "Escape" && setIsMenuOpen(false);
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isMenuOpen]);

  return (
    <>
      <nav aria-label="Invitation sections" className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 lg:block">
        <ul className="flex flex-col items-end gap-5">
          {SECTIONS.map((section) => {
            const isActive = activeId === section.id;
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className="group flex items-center gap-3 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#C2A15F]"
                >
                  <span className="translate-x-2 rounded-full bg-[#FBF7F0]/90 px-3 py-1 text-[0.65rem] tracking-[0.3em] text-[#4A1420] uppercase opacity-0 shadow-sm backdrop-blur transition duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                    {section.label}
                  </span>
                  <span
                    className={`block rotate-45 border border-[#C2A15F] transition-all duration-500 ${isActive ? "h-3 w-3 bg-[#C2A15F]" : "h-2 w-2 bg-transparent"}`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => setIsMenuOpen((open) => !open)}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-menu"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-[60] flex h-12 w-12 items-center justify-center rounded-full border border-[#C2A15F]/50 bg-[#FBF7F0]/85 text-[#4A1420] shadow-lg shadow-black/10 backdrop-blur-md transition active:scale-95 lg:hidden"
      >
        {isMenuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Invitation sections"
            className="fixed inset-0 z-50 flex overflow-y-auto overscroll-contain bg-[#3E0F1A]/95 px-6 py-20 backdrop-blur-md lg:hidden short:py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.ul className="m-auto flex flex-col items-center gap-5 short:grid short:grid-cols-2 short:gap-x-12 short:gap-y-3" variants={menuList} initial="hidden" animate="visible">
              {SECTIONS.map((section, index) => (
                <motion.li key={section.id} variants={menuItem}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={activeId === section.id ? "true" : undefined}
                    className={`flex items-baseline gap-4 py-1 text-3xl font-light transition-colors short:text-2xl ${FONT.serif} ${activeId === section.id ? "text-[#E9CF98]" : "text-[#FBF7F0] hover:text-[#E9CF98]"}`}
                  >
                    <span className="text-xs tracking-[0.3em] text-[#D9BC82]/70">{String(index + 1).padStart(2, "0")}</span>
                    {section.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
