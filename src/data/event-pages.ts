/**
 * Extra content for event detail pages.
 *
 * To add an event:
 *   1. Add it to EVENTS in ./content.ts with link "/events/<slug>" (and endsAt).
 *      That alone gives it a card and a detail page with registration and map.
 *   2. Optionally add an entry here for richer sections. Every field is optional,
 *      and a section only shows when its field is filled.
 */
export type Photo = { src: string; alt: string };

export type EventPageContent = {
  /** Big headline, if different from the card title. */
  heading?: string;
  hindi?: string;
  tagline?: string;
  intro?: string[];
  /** Transparent waist-up cut-out; gives the event the portrait hero. */
  portrait?: Photo;
  /** Hero colour mood; maroon when not set. */
  theme?: "saffron" | "rose" | "ember" | "dusk";
  heroImage?: string;
  timeLabel?: string;
  about?: { title: string; paragraphs: string[]; closing?: string };
  poster?: { src: string; alt: string; width: number; height: number };
  highlights?: { title: string; items: { title: string; text: string }[] };
  reasons?: { title: string; items: string[]; closing?: string };
  /** Photos from this event only. */
  photos?: Photo[];
  videoId?: string;
  press?: Photo[];
  closing?: { title: string; paragraphs: string[] };
  note?: string;
  registrationText?: string[];
};

/** Shown on upcoming events that have no photos of their own, labelled as past gatherings. */
export const PAST_GATHERINGS: Photo[] = [
  { src: "/mahotsav/images/gallery/glimpse-4.jpg", alt: "Blessings of Gurudev" },
  { src: "/mahotsav/images/gallery/glimpse-7.jpg", alt: "Joy of bhajan" },
  { src: "/mahotsav/images/gallery/glimpse-3.jpg", alt: "Celebration at Sakshi Dham" },
  { src: "/mahotsav/images/gallery/glimpse-5.jpg", alt: "Prasad shared together" },
  { src: "/mahotsav/images/gallery/glimpse-6.jpg", alt: "Satsang together" },
  { src: "/mahotsav/images/gallery/glimpse-1.jpg", alt: "Divine discourse" },
  { src: "/mahotsav/images/gallery/glimpse-2.jpg", alt: "A hall full of devotion" },
];

export const EVENT_PAGES: Record<string, EventPageContent> = {
  "nav-varsh-mahotsav-2027": {
    heading: "New Year Festival 2027",
    hindi: "नव वर्ष महोत्सव",
    tagline: "Begin the New Year with Gurudev’s Divine Blessings!",
    intro: [
      "A New Year. A New Beginning. A New Spiritual Journey.",
      "Welcome 2027 in the divine presence of Sadguru Sakshi Shree. Begin the year with spiritual wisdom, meditation, inspirational satsang and the divine blessings of Gurudev.",
      "Let this New Year be an opportunity to discover inner peace, embrace positivity and move towards a more meaningful life.",
    ],
    portrait: { src: "/images/sakshi-shree-hero-portrait.webp", alt: "Sadguru Sakshi Shree" },
    timeLabel: "10:00 AM Onwards",
    about: {
      title: "Start Your New Year with Positivity, Peace & Spiritual Wisdom",
      paragraphs: [
        "Every New Year brings new hopes, fresh beginnings and endless possibilities. But the most beautiful beginning is the one that starts from within.",
        "Science Divine Foundation warmly invites you to celebrate the New Year 2027 in the divine presence of Sadguru Sakshi Shree.",
        "Experience a spiritually enriching gathering filled with meditation, inspirational discourse, divine blessings and meaningful moments with family and loved ones.",
        "This is not just a celebration; it is an opportunity to reconnect with yourself, gain a fresh perspective on life and welcome the year with a peaceful and positive mindset.",
      ],
      closing: "Let’s make this New Year a new beginning!",
    },
    poster: { src: "/images/events/nav-varsh-mahotsav-2027.jpg", alt: "नव वर्ष महोत्सव निमंत्रण, रविवार 3 जनवरी 2027", width: 1920, height: 1039 },
    highlights: {
      title: "Experience a Day Filled with Divine Grace & Spiritual Energy",
      items: [
        { title: "Meditation & Inspirational Discourse", text: "Experience inner peace and clarity through guided meditation and enlightening spiritual teachings." },
        { title: "Gurudev's Personal Blessings", text: "Receive the divine blessings of Sadguru Sakshi Shree and begin your New Year with positivity and grace." },
        { title: "Inspirational Satsang", text: "Immerse yourself in uplifting spiritual wisdom and discover meaningful insights for a better life." },
        { title: "Prasad & Divine Togetherness", text: "Enjoy Prasad and experience the warmth of togetherness, love and spiritual connection." },
      ],
    },
    reasons: {
      title: "Give Your New Year a Meaningful Beginning",
      items: [
        "Start the year with positive thoughts and spiritual awareness.",
        "Experience meditation and inner tranquillity.",
        "Receive Gurudev's divine blessings.",
        "Gain inspiration and wisdom for your life journey.",
        "Spend meaningful moments with your family and loved ones.",
      ],
      closing: "A beautiful beginning can bring a beautiful change to life.",
    },
    closing: {
      title: "Let’s Welcome 2027 with Gurukripa!",
      paragraphs: [
        "A New Year is not just about changing dates. It is about welcoming new possibilities, transforming perspectives and taking a step towards a more conscious and joyful life.",
        "Join us with your family and loved ones for this special celebration. Your presence will make this occasion even more special!",
      ],
    },
    registrationText: [
      "Reserve your presence at the New Year Festival 2027 and celebrate the beginning of a beautiful year in the divine company of Sadguru Sakshi Shree.",
      "Fill in the registration form below to confirm your participation.",
    ],
    note: "Please arrive on time to collect your token and enjoy the complete programme.",
  },
  "vasant-mahotsav-2027": {
    poster: { src: "/images/events/vasant-mahotsav-2027-v4.jpg", alt: "वसंत महोत्सव निमंत्रण, रविवार 7 फ़रवरी 2027", width: 1672, height: 941 },
    theme: "saffron",
    portrait: { src: "/images/guruji-namaste-new.webp", alt: "Sadguru Sakshi Shree" },
  },
  "hari-milan-samaroh-2027": {
    poster: { src: "/images/events/hari-milan-samaroh-2027-v6.jpg", alt: "होली मिलन समारोह निमंत्रण, रविवार 7 मार्च 2027", width: 1672, height: 941 },
    theme: "rose",
    portrait: { src: "/images/sakshi-shree-new-portrait.png", alt: "Sadguru Sakshi Shree" },
  },
  "rashtrayog-dhyan-karyakram-2027": {
    poster: { src: "/images/events/rashtrayog-dhyan-karyakram-2027-v4.jpg", alt: "राष्ट्रयोग एवं ध्यान कार्यक्रम निमंत्रण, रविवार 4 अप्रैल 2027", width: 1672, height: 941 },
    theme: "ember",
    portrait: { src: "/mahotsav/images/sadguru-invitation-cutout.png", alt: "Sadguru Sakshi Shree" },
  },
  "sakshi-sadhana-retreat-april-2027": {
    poster: { src: "/images/events/sakshi-sadhana-retreat-april-2027-v3.jpg", alt: "साक्षी साधना रिट्रीट, माउंट आबू, 23 से 25 अप्रैल 2027", width: 1920, height: 1080 },
    theme: "dusk",
    portrait: { src: "/mahotsav/images/sadguru-invitation-cutout.png", alt: "Sadguru Sakshi Shree" },
  },
  "sakshi-sadhana-retreat-december-2026": {
    poster: { src: "/images/events/sakshi-sadhana-retreat-december-2026-v3.jpg", alt: "साक्षी साधना रिट्रीट, 23 से 25 दिसंबर 2026", width: 1920, height: 1080 },
  },
  "shiksha-sewa-sankalp-mahotsav-2026": {
    videoId: "bn_FFq716NI",
    press: [
      { src: "/images/media/dainik-bhaskar-janmotsav-seva.webp", alt: "Dainik Bhaskar coverage" },
      { src: "/images/media/uday-bhoomi-shiksha-sankalp.webp", alt: "Uday Bhoomi coverage" },
      { src: "/images/media/virat-vaibhav-janmotsav-seva.webp", alt: "Virat Vaibhav coverage" },
      { src: "/images/media/lok-bharti-daily-meditation.webp", alt: "Lok Bharti coverage" },
    ],
  },
};
