import { FONT } from "../../constants/typography";
import Reveal from "../animations/Reveal";
import Ornament from "./Ornament";

export function Eyebrow({ as: Tag = "p", children, className = "text-[#8A6A2E]" }) {
  return <Tag className={`block text-[0.68rem] font-medium tracking-[0.42em] uppercase sm:text-xs ${className}`}>{children}</Tag>;
}

export function SectionHeader({ id, eyebrow, title, dark = false }) {
  return (
    <header className="relative mx-auto max-w-2xl text-center">
      <Reveal>
        <Eyebrow className={dark ? "text-[#D9BC82]" : "text-[#8A6A2E]"}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.12}>
        <h2
          id={id}
          className={`mt-5 text-[2.6rem] leading-[1.05] font-light sm:text-6xl md:text-7xl ${FONT.serif} ${dark ? "text-[#FBF7F0]" : "text-[#4A1420]"}`}
        >
          {title}
        </h2>
      </Reveal>
      <Ornament className={`mt-6 ${dark ? "text-[#D9BC82]" : "text-[#C2A15F]"}`} />
    </header>
  );
}
