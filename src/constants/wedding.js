export const WEDDING = {
  groom: "Unison",
  bride: "Yuphina",
  dateLabel: "Mangsir 27",
  gregorianLabel: "Sunday, 13 December 2026",
  dateTime: "2026-12-13T00:00:00+05:45",
  venue: {
    name: "Khokana Party Venue",
    location: "Karyabinayak",
  },
};

const photo = (file, alt, caption, position = "object-center") => ({
  src: `${import.meta.env.BASE_URL}images/gallery/${file}`,
  alt,
  caption,
  position,
});

export const PHOTOS = {
  cityLights: photo("city-lights.jpg", "Unison and Yuphina laughing together against glowing city lights", "City Lights", "object-[50%_40%]"),
  groom: photo("unison.jpg", "Portrait of Unison", "Unison", "object-[70%_35%]"),
  bride: photo("yuphina.jpg", "Portrait of Yuphina", "Yuphina", "object-[55%_30%]"),
  eveningGlow: photo("evening-glow.jpg", "Unison and Yuphina sharing a quiet smile under warm evening lights", "Evening Glow", "object-[50%_25%]"),
  garden: photo("garden-walk.jpg", "Yuphina and Unison holding hands beside a stone wall beneath the trees", "Hand in Hand"),
  illustrated: photo("illustrated-together.jpg", "An illustrated portrait of Unison and Yuphina holding hands on a sunlit path", "Drawn Together", "object-[50%_30%]"),
};

export const COUPLE = [
  { ...PHOTOS.groom, name: WEDDING.groom, role: "The Groom" },
  { ...PHOTOS.bride, name: WEDDING.bride, role: "The Bride" },
];

export const STORY_CHAPTERS = [
  {
    eyebrow: "Chapter One",
    title: "Where It All Began",
    text: "Every love story has a beginning worth remembering. The moment our paths first crossed will be shared here soon.",
    image: PHOTOS.cityLights,
  },
  {
    eyebrow: "Chapter Two",
    title: "Growing Together",
    text: "Through laughter, patience and countless shared moments, two lives slowly became one. These memories are on their way.",
    image: PHOTOS.garden,
  },
  {
    eyebrow: "Chapter Three",
    title: "The Promise of Forever",
    text: "A promise made with full hearts, and a forever we are ready to begin, surrounded by everyone we love.",
    image: PHOTOS.eveningGlow,
  },
];

export const GALLERY = [PHOTOS.cityLights, PHOTOS.groom, PHOTOS.garden, PHOTOS.bride, PHOTOS.eveningGlow, PHOTOS.illustrated];
