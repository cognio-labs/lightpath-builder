import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, Check, Clock, Flower2, HandHeart, Info, MapPin, Navigation, Phone, Users } from "lucide-react";
import { MAPS_URL, PHONES, VENUE } from "./ContactLocation";
import { RegistrationForm } from "./RegistrationForm";
import styles from "./festival.module.css";

/** Full landing page for one festival; each event passes its own words, photos and colour theme. */
export type FestivalContent = {
  slug: string;
  name: string;
  shortName: string;
  hindi: [string, string];
  startDate: string;
  day: string;
  date: string;
  image: string;
  flowers: string;
  portrait: string;
  ribbon: string;
  tagline: string;
  intro: string[];
  about: { heading: string; paragraphs: string[]; quote: string; photo: string; photoAlt: string };
  highlights: { title: string; text: string; image: string; alt: string }[];
  why: { lead: string; reasons: string[]; quote: string };
  final: { heading: string; paragraphs: string[] };
};

const gallery = "/mahotsav/images/gallery";
const ICONS = [Flower2, BookOpen, HandHeart, Users];
const GLIMPSES = ["glimpse-1", "glimpse-2", "glimpse-3", "glimpse-6", "glimpse-7"];

export function FestivalLanding({ content: c }: { content: FestivalContent }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: c.name,
    startDate: c.startDate,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "Siddha Sudarshan Sakshi Dham", address: VENUE },
    image: [`https://sciencedivine.org${c.image}`],
    organizer: { "@type": "Organization", name: "Science Divine Foundation", url: "https://sciencedivine.org" },
  };

  return (
    <div className={`${styles.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className={styles.hero}>
        <Image src={c.flowers} alt="" fill preload sizes="100vw" className={styles.flowers} />
        <div className={styles.wash} />
        <div className={styles.petals} aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
        </div>
        <div className={styles.heroInner}>
          <div className={styles.guru}>
            <Image src={c.portrait} alt="Sadguru Sakshi Shree" fill preload sizes="(max-width: 900px) 90vw, 620px" />
          </div>
          <div className={styles.heroText}>
            <h1 lang="hi">
              <span>{c.hindi[0]}</span> <span>{c.hindi[1]}</span>
            </h1>
            <h2 className={styles.english}>{c.name}</h2>
            <p className={styles.ribbon}>{c.ribbon}</p>
            <p className={styles.tagline}>{c.tagline}</p>
            <div className={styles.intro}>
              {c.intro.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className={styles.when}>
              <p><Calendar aria-hidden="true" /> <span>{c.day},<br />{c.date}</span></p>
              <p><Clock aria-hidden="true" /> <span>10:00 AM<br />Onwards</span></p>
            </div>
            <div className={styles.actions}>
              <a href="#register" className={styles.button}>Register Now <ArrowRight size={18} /></a>
              <a href="#about" className={styles.outline}>Explore Event <ArrowRight size={18} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={`${styles.wrap} ${styles.about}`}>
        <div>
          <p className={styles.kicker}>About the Event</p>
          <h2>{c.about.heading}</h2>
          {c.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className={styles.quote}>{c.about.quote}</p>
        </div>
        <div className={styles.aboutPhoto}>
          <Image src={c.about.photo} alt={c.about.photoAlt} fill sizes="(max-width: 900px) 100vw, 520px" />
        </div>
      </section>

      <section className={styles.wrap}>
        <h2 className={styles.title}>Event Highlights</h2>
        <p className={styles.sub}>Experience a Beautiful Gathering of Spirituality &amp; Togetherness</p>
        <div className={styles.cards}>
          {c.highlights.map((h, i) => {
            const Icon = ICONS[i];
            return (
            <article key={h.title} className={styles.card}>
              <div className={styles.cardPhoto}>
                <Image src={h.image} alt={h.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 300px" />
              </div>
              <span className={styles.badge}><Icon size={24} aria-hidden="true" /></span>
              <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </article>
            );
          })}
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.columns}`}>
        <div>
          <h2>Why Should You Join Us?</h2>
          <p className={styles.lead}>{c.why.lead}</p>
          <ul className={styles.reasons}>
            {c.why.reasons.map((r) => (
              <li key={r}><span><Check size={13} aria-hidden="true" /></span>{r}</li>
            ))}
          </ul>
          <p className={styles.quote}>{c.why.quote}</p>
        </div>
        <div className={styles.details}>
          <h2>Event Details</h2>
          <p className={styles.lead}>Save the Date – Be a Part of This Divine Celebration!</p>
          <dl>
            <dt><Calendar size={18} aria-hidden="true" /> Event:</dt><dd>{c.name}</dd>
            <dt><Calendar size={18} aria-hidden="true" /> Date:</dt><dd>{c.day}, {c.date}</dd>
            <dt><Clock size={18} aria-hidden="true" /> Time:</dt><dd>10:00 AM Onwards</dd>
            <dt><MapPin size={18} aria-hidden="true" /> Venue:</dt><dd>Siddha Sudarshan Sakshi Dham<br />{VENUE}</dd>
          </dl>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={styles.button}>
            <Navigation size={16} /> Get Directions
          </a>
        </div>
        <div id="register" className={styles.register}>
          <h2>Celebrate {c.shortName} with Us!</h2>
          <p>Join us for a beautiful spiritual gathering in the divine presence of Sadguru Sakshi Shree.</p>
          <p>Reserve your presence and become a part of {c.name}.</p>
          <RegistrationForm compact events={[{ slug: c.slug, name: c.name }]} />
          <p className={styles.token}><Info size={15} aria-hidden="true" /> Please arrive on time to collect your token.</p>
        </div>
      </section>

      <section className={styles.wrap}>
        <h2 className={styles.title}>A Glimpse of Divine Celebration</h2>
        <p className={styles.sub}>Moments from our past gatherings</p>
        <div className={styles.glimpses}>
          {GLIMPSES.map((name) => (
            <a key={name} href={`${gallery}/${name}.jpg`} target="_blank" rel="noopener noreferrer">
              <Image src={`${gallery}/${name}.jpg`} alt="Devotees at a Science Divine gathering" fill sizes="(max-width: 600px) 50vw, 240px" />
            </a>
          ))}
        </div>
      </section>

      <section className={styles.final}>
        <Image src={c.flowers} alt="" fill sizes="100vw" className={styles.flowers} />
        <div className={styles.wash} />
        <div className={`${styles.wrap} ${styles.finalInner}`}>
          <div>
            <h2>{c.final.heading}</h2>
            {c.final.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <a href="#register" className={styles.button}>Your Presence Will Make This Celebration More Special!</a>
          </div>
          <p className={styles.blessing}>With the Divine Blessings of<b>Sadguru Sakshi Shree</b></p>
        </div>
      </section>

      <div className={styles.strip}>
        <div className={`${styles.wrap} ${styles.stripInner}`}>
          <p>
            <b>Science Divine Foundation</b><br />A Flagship Initiative of Science Divine Foundation
          </p>
          <p className={styles.phones}>
            <span>For Registration &amp; Event Enquiries:</span>
            <Phone size={16} aria-hidden="true" />
            {PHONES.map((p) => (
              <a key={p} href={`tel:+91${p.replace(" ", "")}`}>{p}</a>
            ))}
          </p>
          <p className={styles.motto}>Jagen Aur Jagayen!</p>
        </div>
      </div>
    </div>
  );
}
