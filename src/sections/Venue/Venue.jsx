import { CalendarHeart, Landmark, MapPin } from "lucide-react";
import Reveal from "../../components/animations/Reveal";
import FloralSprig from "../../components/common/FloralSprig";
import Ornament from "../../components/common/Ornament";
import RevealImage from "../../components/common/RevealImage";
import { Eyebrow } from "../../components/common/Typography";
import Section from "../../components/layout/Section";
import { FONT } from "../../constants/typography";
import { PHOTOS, WEDDING } from "../../constants/wedding";

const DETAILS = [
  { icon: CalendarHeart, label: "Date", value: WEDDING.dateLabel, note: WEDDING.gregorianLabel },
  { icon: Landmark, label: "Venue", value: WEDDING.venue.name },
  { icon: MapPin, label: "Location", value: WEDDING.venue.location },
];

export default function Venue() {
  return (
    <Section id="venue" className="bg-[#FBF7F0]">
      <FloralSprig className="absolute -right-16 -bottom-12 -z-10 h-40 w-40 -scale-x-100 text-[#C2A15F]/50 sm:h-64 sm:w-64" />

      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2 md:gap-20">
        <div className="text-center md:text-left">
          <Reveal>
            <Eyebrow>Where Two Hearts Unite</Eyebrow>
          </Reveal>
          <Reveal delay={0.12}>
            <h2 id="venue-title" className={`mt-5 text-5xl leading-[1.05] font-light text-[#4A1420] sm:text-6xl ${FONT.serif}`}>
              {WEDDING.venue.name}
            </h2>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm tracking-[0.3em] text-[#6B5648] uppercase md:justify-start">
              <MapPin size={16} strokeWidth={1.4} className="text-[#C2A15F]" aria-hidden="true" />
              {WEDDING.venue.location}
            </p>
          </Reveal>
          <Ornament className="mt-8 text-[#C2A15F] md:mx-0" />

          <div className="mt-10 flex flex-col gap-6">
            {DETAILS.map((detail, index) => {
              const Icon = detail.icon;
              return (
                <Reveal key={detail.label} delay={0.2 + index * 0.12}>
                  <div className="flex items-center gap-5 border-b border-[#C2A15F]/25 pb-6 text-left">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#C2A15F]/50 text-[#8A6A2E]">
                      <Icon size={20} strokeWidth={1.3} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.72rem] tracking-[0.35em] text-[#8A6A2E] uppercase">{detail.label}</p>
                      <p className={`mt-1 text-2xl text-[#3A2A22] ${FONT.serif}`}>{detail.value}</p>
                      {detail.note && <p className="text-sm text-[#6B5648]">{detail.note}</p>}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden="true" className="absolute -inset-3 rounded-t-full border border-[#C2A15F]/50 sm:-inset-4" />
          <RevealImage image={PHOTOS.illustrated} className="aspect-[3/4] w-full rounded-t-full shadow-2xl shadow-[#4A1420]/15" />
        </div>
      </div>
    </Section>
  );
}
