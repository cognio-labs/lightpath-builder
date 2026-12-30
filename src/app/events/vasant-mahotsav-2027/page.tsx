import type { Metadata } from "next";
import { FestivalLanding, type FestivalContent } from "@/components/events/FestivalLanding";

// This static route takes precedence over events/[slug] for this one event.
const content: FestivalContent = {
  "slug": "vasant-mahotsav-2027",
  "name": "Vasant Mahotsav 2027",
  "shortName": "Vasant Mahotsav",
  "hindi": [
    "वसंत",
    "महोत्सव 2027"
  ],
  "startDate": "2027-02-07T10:00:00+05:30",
  "day": "Sunday",
  "date": "07 February 2027",
  "image": "/images/events/vasant-mahotsav-2027-v4.jpg",
  "flowers": "/images/events/vasant-flowers.jpg",
  "portrait": "/images/guru/sakshi-shree-park.png",
  "ribbon": "Welcome the Season of Joy, Positivity & Spiritual Awakening!",
  "tagline": "A Celebration of Spring, Spiritual Wisdom and Divine Blessings.",
  "intro": [
    "Celebrate the beautiful spirit of Vasant Mahotsav in the divine presence of Sadguru Sakshi Shree. Experience a peaceful and spiritually uplifting gathering filled with meditation, inspirational satsang and divine blessings.",
    "Let this beautiful occasion inspire you to embrace positivity, discover inner peace and welcome new beginnings with a joyful heart."
  ],
  "about": {
    "heading": "Celebrate the Beauty of Spring with Spiritual Wisdom & Divine Grace",
    "paragraphs": [
      "Vasant Mahotsav is a beautiful occasion to welcome the spirit of spring, positivity and new beginnings.",
      "Science Divine Foundation warmly invites you to celebrate this special gathering in the divine presence of Sadguru Sakshi Shree.",
      "Just as spring brings freshness and new energy to nature, let this occasion inspire freshness in your thoughts, positivity in your heart and awareness in your life.",
      "Join us for a spiritually enriching experience featuring meditation, inspirational satsang and divine blessings.",
      "Come with your family and loved ones and become a part of this beautiful celebration."
    ],
    "quote": "Let’s welcome the season of spring with a peaceful mind and a joyful heart!",
    "photo": "/images/vasant-mahotsav-real.webp",
    "photoAlt": "Gurudev being welcomed with flowers at a Vasant Mahotsav"
  },
  "highlights": [
    {
      "title": "Meditation & Inner Peace",
      "text": "Experience moments of calmness and inner clarity through meditation and spiritual awareness.",
      "image": "/images/about-sound-mind.webp",
      "alt": "A person meditating on a mountain at sunrise"
    },
    {
      "title": "Inspirational Satsang",
      "text": "Immerse yourself in uplifting spiritual teachings and meaningful insights from Sadguru Sakshi Shree.",
      "image": "/mahotsav/images/gallery/glimpse-1.jpg",
      "alt": "Gurudev addressing a large gathering"
    },
    {
      "title": "Gurudev’s Divine Blessings",
      "text": "Begin this beautiful occasion with the divine blessings and spiritual guidance of Gurudev.",
      "image": "/mahotsav/images/gallery/glimpse-4.jpg",
      "alt": "Devotees receiving blessings from Gurudev"
    },
    {
      "title": "Spiritual Togetherness",
      "text": "Celebrate this special gathering with family and loved ones in an atmosphere of positivity, devotion and togetherness.",
      "image": "/mahotsav/images/gallery/glimpse-5.jpg",
      "alt": "Devotees sharing prasad together"
    }
  ],
  "why": {
    "lead": "Welcome New Beginnings with a Positive Mindset",
    "reasons": [
      "Experience meditation and inner tranquillity.",
      "Gain inspiration through spiritual wisdom.",
      "Receive Gurudev’s divine blessings.",
      "Embrace positivity and a fresh perspective on life.",
      "Spend meaningful moments with family and loved ones."
    ],
    "quote": "Let the beauty of spring inspire the beauty within you!"
  },
  "final": {
    "heading": "Welcome Spring with Gurukripa!",
    "paragraphs": [
      "Let this Vasant Mahotsav become an opportunity to welcome positivity, discover inner peace and experience the beauty of spiritual togetherness.",
      "Join Sadguru Sakshi Shree and Science Divine Foundation for this beautiful celebration."
    ]
  }
};

export const metadata: Metadata = {
  title: "Vasant Mahotsav 2027 | Science Divine Foundation",
  description: "Vasant Mahotsav on Sunday, 07 February 2027, 10:00 AM onwards at Siddha Sudarshan Sakshi Dham, Ghaziabad, in the divine presence of Sadguru Sakshi Shree.",
  alternates: { canonical: "/events/vasant-mahotsav-2027" },
  openGraph: { title: "Vasant Mahotsav 2027", url: "/events/vasant-mahotsav-2027", images: [{ url: content.image }] },
};

export default function VasantMahotsavPage() {
  return <FestivalLanding content={content} />;
}
