// Text and images for the Holi Milan Samaroh 2027 page (designed in Google AI Studio).
import { MAPS_URL, VENUE } from "@/components/events/ContactLocation";

const art = "/images/events/hari-milan";
// Real photos of past gatherings. Anything captioned as a past event must use these.
const photos = "/mahotsav/images/gallery";

export const EVENT = {
  slug: "hari-milan-samaroh-2027",
  guru: "Sadguru Sakshi Shree",
  title: "Holi Milan Samaroh 2027",
  hindiTitle: "होली मिलन समारोह",
  tagline: "A Sacred Gathering of Spiritual Wisdom, Devotion & Togetherness",
  dateLabel: "Sunday, 07 March 2027",
  timeLabel: "10:00 AM Onwards",
  startIso: "2027-03-07T10:00:00+05:30",
  endIso: "2027-03-07T14:00:00+05:30",
  venueName: "Siddha Sudarshan Sakshi Dham",
  venueAddress: VENUE,
  mapsUrl: MAPS_URL,
  foundation: "Science Divine Foundation",
};

export const HERO_IMAGE = "/images/events/rashtrayog-temple-lake.webp";
export const ABOUT_IMAGE = `${photos}/glimpse-4.jpg`;

export const HIGHLIGHTS = [
  { index: "01", title: "Meditation & Inner Peace", description: "Experience inner peace and clarity through meditation.", image: `${art}/meditation.jpg`, alt: "A person meditating on a mountain at sunrise", featured: true },
  { index: "02", title: "Inspirational Satsang", description: "Immerse yourself in uplifting spiritual teachings.", image: `${photos}/glimpse-1.jpg`, alt: "Gurudev addressing a large gathering", featured: false },
  { index: "03", title: "Gurudev’s Divine Blessings", description: "Begin this beautiful occasion with divine blessings.", image: `${art}/prayer.jpg`, alt: "Hands folded in prayer at sunrise", featured: false },
  { index: "04", title: "Spiritual Togetherness", description: "Celebrate with family and loved ones in an atmosphere of love.", image: `${art}/prasad.jpg`, alt: "A family sharing prasad together", featured: true },
];

export const REASONS = [
  "Experience meditation and inner tranquillity.",
  "Gain inspiration through spiritual wisdom.",
  "Receive Gurudev’s divine blessings.",
  "Embrace positivity and a fresh perspective.",
  "Spend meaningful moments with loved ones.",
];

export const GALLERY = [
  { image: `${photos}/glimpse-6.jpg`, label: "Satsang", caption: "Devotees seated together for satsang." },
  { image: `${photos}/glimpse-3.jpg`, label: "Gathering", caption: "A large gathering in the courtyard." },
  { image: `${photos}/glimpse-5.jpg`, label: "Prasad", caption: "Devotees sharing prasad together." },
  { image: `${photos}/glimpse-1.jpg`, label: "Pravachan", caption: "Gurudev addressing a large gathering." },
  { image: `${photos}/glimpse-2.jpg`, label: "Congregation", caption: "A full auditorium at a Science Divine programme." },
  { image: `${photos}/glimpse-7.jpg`, label: "Devotion", caption: "Devotees joining in with joy and devotion." },
];
