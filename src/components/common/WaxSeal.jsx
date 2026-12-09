import { FONT } from "../../constants/typography";
import { WEDDING } from "../../constants/wedding";

const SEAL_PATH = `${Array.from({ length: 96 }, (_, index) => {
  const angle = (index / 96) * Math.PI * 2;
  const radius = 56 + Math.sin(angle * 9) * 2.2 + Math.sin(angle * 14 + 1) * 1.4;
  const x = (60 + Math.cos(angle) * radius).toFixed(2);
  const y = (60 + Math.sin(angle) * radius).toFixed(2);
  return `${index === 0 ? "M" : "L"}${x} ${y}`;
}).join(" ")}Z`;

export default function WaxSeal({ className = "" }) {
  return (
    <span className={`@container relative block ${className}`}>
      <svg viewBox="0 0 120 120" aria-hidden="true" className="h-full w-full drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]">
        <path d={SEAL_PATH} className="fill-[#8E2A3A]" />
        <circle cx="60" cy="60" r="44" className="fill-none stroke-[#5E1626]" strokeWidth="5" />
        <circle cx="60" cy="60" r="40" className="fill-none stroke-[#D9BC82]/70" strokeWidth="0.8" />
      </svg>
      <span className={`absolute inset-0 flex items-center justify-center text-[30cqw] leading-none text-[#E9CF98] italic ${FONT.serif}`}>
        {WEDDING.groom[0]}
        <span className="mx-0.5 text-[19cqw]">&amp;</span>
        {WEDDING.bride[0]}
      </span>
    </span>
  );
}
