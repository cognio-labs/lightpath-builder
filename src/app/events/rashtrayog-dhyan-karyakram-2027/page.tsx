import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, Check, Clock, Flower2, HandHeart, MapPin, Phone, Star, Users } from "lucide-react";
import { Lotus, Meditator } from "@/components/events/Lotus";
import { MAPS_URL, PHONES, VENUE } from "@/components/events/ContactLocation";
import { RegistrationForm } from "@/components/events/RegistrationForm";
import { EVENTS, LOGO_URL } from "@/data/content";
import styles from "@/components/events/landing.module.css";

// This static route takes precedence over events/[slug] for this one event.
const event = EVENTS.find((e) => e.slug === "rashtrayog-dhyan-karyakram-2027")!;
const gallery = "/mahotsav/images/gallery";
const flowers = "/images/events/hari-milan-flowers.jpg";
const meditation = "/images/about-sound-mind.webp";
const name = "Rashtrayog Evam Dhyan Ka Adbhut Karyakram";

export const metadata: Metadata = {
  title: "Rashtrayog Evam Dhyan Ka Adbhut Karyakram 2027 | Science Divine Foundation",
  description:
    "Rashtrayog Evam Dhyan Ka Adbhut Karyakram on Sunday, 04 April 2027, 10:00 AM onwards at Siddha Sudarshan Sakshi Dham, Ghaziabad, with Sadguru Sakshi Shree.",
  alternates: { canonical: event.link },
  openGraph: { title: name, url: event.link, images: [{ url: event.image }] },
};

const HIGHLIGHTS = [
  { icon: Flower2, title: ["Meditation &", "Inner Peace"], text: "Experience inner peace through guided meditation.", image: meditation, alt: "A person meditating on a mountain at sunrise" },
  { icon: BookOpen, title: ["Inspirational", "Satsang"], text: "Gain spiritual wisdom for a better life.", image: `${gallery}/glimpse-2.jpg`, alt: "An audience listening at a Science Divine gathering" },
  { icon: HandHeart, title: ["Gurudev’s", "Divine Blessings"], text: "Begin this beautiful occasion with divine blessings.", image: `${gallery}/glimpse-4.jpg`, alt: "Devotees receiving blessings from Gurudev" },
  { icon: Users, title: ["Spiritual", "Togetherness"], text: "Be a part of this divine spiritual journey.", image: `${gallery}/glimpse-7.jpg`, alt: "Devotees raising their hands together" },
];

const REASONS = [
  "Experience meditation and inner tranquillity.",
  "Gain inspiration through spiritual wisdom.",
  "Receive Gurudev’s divine blessings.",
  "Embrace positivity and a fresh perspective.",
  "Spend meaningful moments with loved ones.",
];

const GLIMPSES = ["glimpse-3", "glimpse-1", "glimpse-7", "glimpse-5", "glimpse-6"];

export default function RashtrayogPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name,
    startDate: "2027-04-04T10:00:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "Siddha Sudarshan Sakshi Dham", address: VENUE },
    image: [`https://sciencedivine.org${event.image}`],
    organizer: { "@type": "Organization", name: "Science Divine Foundation", url: "https://sciencedivine.org" },
  };

  return (
    <div className={`${styles.page} ${styles.warm}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className={styles.hero}>
        <div className={styles.wash} />
        <div className={`${styles.corner} ${styles.cornerL}`}><Image src={flowers} alt="" fill sizes="300px" /></div>
        <div className={`${styles.corner} ${styles.cornerR}`}><Image src={flowers} alt="" fill sizes="300px" /></div>
        <div className={styles.silhouette}><Meditator /></div>
        <div className={styles.brand}>
          <Image src={LOGO_URL} alt="Science Divine" width={132} height={62} />
          <i>Jagen Aur Jagayen!</i>
        </div>
        <div className={styles.heroInner}>
          <div className={styles.guru}>
            <Image src="/images/guru/sakshi-shree-seated.png" alt="Sadguru Sakshi Shree" fill preload sizes="(max-width: 800px) 100vw, 640px" />
          </div>
          <div className={styles.heroText} lang="hi">
            <h1>
              <span>राष्ट्रयोग एवं ध्यान</span> <span>का अद्भुत कार्यक्रम</span>
            </h1>
            <p className={styles.hindiLine}>राष्ट्र चेतना और ध्यान के माध्यम से<br />एक अद्भुत आध्यात्मिक आयोजन</p>
            <div className={`${styles.when} ${styles.joined}`}>
              <p><i><Calendar aria-hidden="true" /></i> <span>रविवार,<br />04 अप्रैल 2027</span></p>
              <p><i><Clock aria-hidden="true" /></i> <span>समय – प्रातः<br />10:00 बजे से</span></p>
            </div>
            <div className={styles.actions}>
              <a href="#register" className={styles.button} lang="en">Register Now <ArrowRight size={18} /></a>
            </div>
          </div>
        </div>
        <svg className={styles.curve} viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 45 C 360 5 700 75 1440 12 L1440 70 L0 70 Z" fill="#fffaf2" />
          <path d="M0 45 C 360 5 700 75 1440 12" fill="none" stroke="#d8a548" strokeWidth="5" />
        </svg>
      </section>

      <section id="about" className={`${styles.wrap} ${styles.about}`}>
        <div>
          <p className={styles.kicker}><Lotus /> About the Event</p>
          <h2>Awaken Your Inner Strength with Yoga, Meditation &amp; Spiritual Wisdom</h2>
          <p>Join Sadguru Sakshi Shree for a spiritually enriching gathering where the power of Yoga, meditation and divine wisdom will help you lead a peaceful, positive and purposeful life.</p>
          <p>This special event is an opportunity to reconnect with yourself, experience inner harmony and embrace the teachings of our Gurudev.</p>
          <p className={styles.quote}>Let’s build a peaceful and positive society together.</p>
        </div>
        <div className={styles.aboutPhoto}>
          <Image src={`${gallery}/glimpse-1.jpg`} alt="Gurudev addressing a large gathering" fill sizes="(max-width: 800px) 100vw, 560px" />
        </div>
      </section>

      <section className={styles.wrap}>
        <h2 className={styles.title}><Lotus /> Event Highlights</h2>
        <p className={styles.sub}>Experience a Day Filled with Spiritual Energy</p>
        <div className={styles.cards}>
          {HIGHLIGHTS.map((h) => (
            <article key={h.alt} className={styles.card}>
              <div className={styles.cardPhoto}>
                <Image src={h.image} alt={h.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 300px" />
              </div>
              <div className={styles.cardHead}>
                <span><h.icon size={22} aria-hidden="true" /></span>
                <h3>{h.title[0]}<br />{h.title[1]}</h3>
              </div>
              <p>{h.text}</p>
            </article>
          ))}
        </div>
      </section>

      <div className={styles.band}>
        <div className={`${styles.wrap} ${styles.trio}`}>
          <section>
            <h2><Lotus /> Why Should You Join Us?</h2>
            <p className={styles.lead}>Give Your Life a Positive Direction</p>
            <ul>
              {REASONS.map((r) => (
                <li key={r}><span><Check size={13} aria-hidden="true" /></span>{r}</li>
              ))}
            </ul>
            <p className={styles.brush}>A better tomorrow begins with a peaceful mind.</p>
          </section>
          <section>
            <h2><Lotus /> Event Details</h2>
            <p className={styles.lead}>Mark Your Calendar!</p>
            <dl>
              <dt><Star size={15} aria-hidden="true" /> Event:</dt><dd>{name}</dd>
              <dt><Calendar size={15} aria-hidden="true" /> Date:</dt><dd>Sunday, 04 April 2027</dd>
              <dt><Clock size={15} aria-hidden="true" /> Time:</dt><dd>10:00 AM Onwards</dd>
              <dt><MapPin size={15} aria-hidden="true" /> Venue:</dt><dd><b>Siddha Sudarshan Sakshi Dham</b><br />{VENUE}</dd>
            </dl>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={styles.button}>Get Directions <ArrowRight size={16} /></a>
          </section>
          <div id="register" className={styles.formCard}>
            <h2>Be a Part of This Divine Event!</h2>
            <p>Reserve your presence and experience the divine energy.</p>
            <RegistrationForm compact icons events={[{ slug: event.slug, name }]} />
            <p>Please arrive on time to enjoy the complete programme.</p>
          </div>
        </div>
      </div>

      <section className={`${styles.wrap} ${styles.glimpseRow}`}>
        <div className={`${styles.edge} ${styles.edgeL}`}><Image src={flowers} alt="" fill sizes="160px" /></div>
        <div className={`${styles.edge} ${styles.edgeR}`}><Image src={flowers} alt="" fill sizes="160px" /></div>
        <h2 className={styles.title}><Lotus /> A Glimpse of Divine Celebration</h2>
        <p className={styles.sub}>Moments from our past gatherings</p>
        <div className={styles.strip}>
          {GLIMPSES.map((g) => (
            <a key={g} href={`${gallery}/${g}.jpg`} target="_blank" rel="noopener noreferrer">
              <Image src={`${gallery}/${g}.jpg`} alt="Devotees at a Science Divine gathering" fill sizes="(max-width: 600px) 50vw, 240px" />
            </a>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <div className={styles.wash} />
        <div className={`${styles.wrap} ${styles.closingInner}`}>
          <div className={styles.seated}>
            <Image src={flowers} alt="" fill sizes="280px" />
            <Meditator />
          </div>
          <div>
            <h2>Let’s Embrace a Peaceful and Positive Life!</h2>
            <p>Join Sadguru Sakshi Shree for this unique opportunity to awaken your inner self and experience the transformative power of meditation and spiritual wisdom.</p>
            <a href="#register" className={styles.button}>Your Presence Will Make This Celebration More Special!</a>
          </div>
          <div className={styles.contact}>
            <p>For Registration &amp; Event Enquiries:</p>
            <p className={styles.phones}>
              <Phone size={18} aria-hidden="true" />
              {PHONES.map((p) => (
                <a key={p} href={`tel:+91${p.replace(" ", "")}`}>{p}</a>
              ))}
            </p>
            <p><b>Science Divine Foundation</b><br /><small>A Flagship Initiative of Science Divine Foundation</small></p>
          </div>
        </div>
      </section>

      <p className={styles.motto}>Jagen Aur Jagayen!</p>
    </div>
  );
}
