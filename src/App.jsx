import { useCallback, useLayoutEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import ScrollProgress from "./components/navigation/ScrollProgress";
import SectionNav from "./components/navigation/SectionNav";
import { useBodyScrollLock } from "./hooks/useBodyScrollLock";
import Closing from "./sections/Closing/Closing";
import Countdown from "./sections/Countdown/Countdown";
import Gallery from "./sections/Gallery/Gallery";
import Invitation from "./sections/Invitation/Invitation";
import LoveStory from "./sections/LoveStory/LoveStory";
import Venue from "./sections/Venue/Venue";
import EnvelopeCover from "./sections/Welcome/EnvelopeCover";
import Welcome from "./sections/Welcome/Welcome";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  useBodyScrollLock(!isOpen);

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  const openInvitation = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setIsOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!isOpen && <EnvelopeCover key="cover" onOpen={openInvitation} />}</AnimatePresence>
      {isOpen && <ScrollProgress />}
      {isOpen && <SectionNav />}
      <main inert={!isOpen}>
        <Welcome isOpen={isOpen} />
        <LoveStory />
        <Invitation />
        <Countdown />
        <Venue />
        <Gallery />
        <Closing />
      </main>
    </MotionConfig>
  );
}
