import type { Metadata } from "next";
import Image from "next/image";
import { MAPS_URL, PHONES, VENUE } from "@/components/events/ContactLocation";
import { RegistrationForm } from "@/components/events/RegistrationForm";
import { EVENTS } from "@/data/content";
import styles from "./newyear.module.css";

// This static route takes precedence over events/[slug] for this one event.
const event = EVENTS.find((e) => e.slug === "nav-varsh-mahotsav-2027")!;

export const metadata: Metadata = {
  title: "New Year Festival 2027 | Science Divine Foundation",
  description:
    "Welcome 2027 in the divine presence of Sadguru Sakshi Shree. Join the New Year Festival on Sunday, 03 January 2027 at Siddha Sudarshan Sakshi Dham, Ghaziabad.",
  alternates: { canonical: event.link },
  openGraph: {
    title: "New Year Festival 2027 | Science Divine Foundation",
    url: event.link,
    images: [{ url: event.image }],
  },
};

const HIGHLIGHTS = [
  {
    icon: "ॐ",
    title: "Meditation & Discourse",
    text: "Experience inner peace and clarity through guided meditation and enlightening spiritual teachings.",
  },
  {
    icon: "✧",
    title: "Gurudev’s Blessings",
    text: "Receive the divine blessings of Sadguru Sakshi Shree and begin your New Year with positivity and grace.",
  },
  {
    icon: "☼",
    title: "Inspirational Satsang",
    text: "Immerse yourself in uplifting spiritual wisdom and discover meaningful insights for a better life.",
  },
  {
    icon: "♡",
    title: "Prasad & Togetherness",
    text: "Enjoy Prasad and experience the warmth of togetherness, love and spiritual connection.",
  },
];

const REASONS = [
  "Start the year with positive thoughts and spiritual awareness.",
  "Experience meditation and inner tranquillity.",
  "Receive Gurudev’s divine blessings.",
  "Gain inspiration and wisdom for your life journey.",
  "Spend meaningful moments with family and loved ones.",
];

export default function NavVarshMahotsavPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "New Year Festival 2027",
    startDate: "2027-01-03T10:00:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "Siddha Sudarshan Sakshi Dham",
      address: VENUE,
    },
    image: [`https://sciencedivine.org${event.image}`],
    organizer: {
      "@type": "Organization",
      name: "Science Divine Foundation",
      url: "https://sciencedivine.org",
    },
  };

  return (
    <div id="top" className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.heroContent}>
            <div className={styles.eyebrow}>Science Divine Foundation presents</div>
            <h1>
              New Year
              <br />
              <em>Festival 2027</em>
            </h1>
            <p>
              Begin the year in the divine presence of Sadguru Sakshi Shree. Welcome a new chapter with spiritual wisdom,
              meditation, inspirational satsang and Gurudev’s blessings.
            </p>
            <div className={styles.heroMeta}>
              <span>Sunday, 03 January 2027</span>
              <span>10:00 AM Onwards</span>
              <span>Ghaziabad, Uttar Pradesh</span>
            </div>
            <div className={styles.heroActions}>
              <a className={styles.btn} href="#register">
                Reserve Your Presence
              </a>
              <a className={`${styles.btn} ${styles.outline}`} href="#about">
                Discover the Celebration
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.intro}>
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>A new year. A new beginning.</div>
          <h2>
            Begin 2027 with
            <br />
            Gurudev’s Divine Blessings
          </h2>
          <div className={styles.ornament}>✧</div>
          <p className={styles.lead}>
            Let this New Year be an opportunity to discover inner peace, embrace positivity and move towards a more
            meaningful life. Join us for a day of reflection, inspiration and spiritual togetherness.
          </p>
          <strong>Jagen Aur Jagayen!</strong>
        </div>
      </section>

      <section className={`${styles.about} ${styles.wrap}`} id="about">
        <div className={styles.aboutImg}>
          <Image
            src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=1100&q=85"
            alt="Peaceful meditation in a serene natural setting"
            fill
            sizes="(max-width: 900px) 100vw, 560px"
          />
          <div className={styles.imageNote}>The most beautiful beginning starts from within.</div>
        </div>
        <div className={styles.aboutCopy}>
          <div className={styles.eyebrow}>About the event</div>
          <h2>Start Your New Year with Positivity, Peace &amp; Spiritual Wisdom</h2>
          <p>
            Every New Year brings new hopes, fresh beginnings and endless possibilities. But the most beautiful beginning
            is the one that starts from within.
          </p>
          <p>
            Science Divine Foundation warmly invites you to celebrate New Year 2027 in the divine presence of Sadguru
            Sakshi Shree.
          </p>
          <p>
            Experience a spiritually enriching gathering filled with meditation, inspirational discourse, divine blessings
            and meaningful moments with family and loved ones.
          </p>
          <p>
            <b>
              More than a celebration, it is an opportunity to reconnect with yourself and welcome the year with a
              peaceful, positive mindset.
            </b>
          </p>
          <a className={styles.btn} href="#register">
            Join the Celebration
          </a>
        </div>
      </section>

      <section className={styles.highlights} id="highlights">
        <div className={styles.wrap}>
          <div className={styles.sectionHead}>
            <div className={styles.eyebrow}>The experience</div>
            <h2>A Day Filled with Divine Grace &amp; Spiritual Energy</h2>
            <p>Pause, reflect and reconnect through moments that nourish the mind and uplift the spirit.</p>
          </div>
          <div className={styles.cards}>
            {HIGHLIGHTS.map((item) => (
              <article key={item.title} className={styles.card}>
                <div className={styles.icon} aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.why} ${styles.wrap}`}>
        <div>
          <div className={styles.eyebrow}>Why join us?</div>
          <h2>Give Your New Year a Meaningful Beginning</h2>
          <p className={styles.whyMuted}>
            Make space for stillness, gratitude and a fresh perspective as you step into 2027.
          </p>
          <div className={styles.quote}>“A beautiful beginning can bring a beautiful change to life.”</div>
        </div>
        <div className={styles.whyPanel}>
          <div className={styles.eyebrow}>Take a moment for yourself</div>
          <ul>
            {REASONS.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.details} id="details">
        <div className={`${styles.wrap} ${styles.detailsGrid}`}>
          <div>
            <div className={styles.eyebrow}>Event details</div>
            <h2>Mark Your Calendar!</h2>
            <p>We look forward to welcoming you and your loved ones for this special New Year gathering.</p>
            <div className={styles.detailList}>
              <div className={styles.detailRow}>
                <b>Event</b>
                <span>New Year Festival 2027</span>
              </div>
              <div className={styles.detailRow}>
                <b>Date</b>
                <span>Sunday, 03 January 2027</span>
              </div>
              <div className={styles.detailRow}>
                <b>Time</b>
                <span>10:00 AM Onwards</span>
              </div>
              <div className={styles.detailRow}>
                <b>Venue</b>
                <span>
                  Siddha Sudarshan Sakshi Dham
                  <br />
                  {VENUE}
                </span>
              </div>
            </div>
            <a className={styles.btn} href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              Get Directions ↗
            </a>
          </div>
          <div className={styles.mapbox}>
            <div>
              <div className={styles.pin} aria-hidden="true">
                ⌖
              </div>
              <h3>Siddha Sudarshan Sakshi Dham</h3>
              <p>{VENUE}</p>
              <a className={styles.mapLink} href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                Open location in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.register} id="register">
        <div className={`${styles.wrap} ${styles.registerGrid}`}>
          <div className={styles.registerCopy}>
            <div className={styles.eyebrow}>Registration</div>
            <h2>Be a Part of This Divine Celebration!</h2>
            <p>
              Reserve your presence at the New Year Festival 2027 and celebrate the beginning of a beautiful year in the
              divine company of Sadguru Sakshi Shree.
            </p>
            <p>
              Fill in the registration form to share your participation details. Our team can follow up with event
              information.
            </p>
            <div className={styles.contactLines}>
              Registration &amp; Event Enquiries
              <br />
              {PHONES.slice(0, 2).map((p, i) => (
                <span key={p}>
                  {i > 0 && "  |  "}
                  <a href={`tel:+91${p.replace(" ", "")}`}>{p}</a>
                </span>
              ))}
              <br />
              {PHONES.slice(2).map((p, i) => (
                <span key={p}>
                  {i > 0 && "  |  "}
                  <a href={`tel:+91${p.replace(" ", "")}`}>{p}</a>
                </span>
              ))}
            </div>
          </div>
          <div className={styles.formWrap}>
            <h3>Register Your Presence</h3>
            <RegistrationForm events={[{ slug: event.slug, name: "New Year Festival 2027" }]} />
            <small className={styles.formNote}>
              Please arrive on time to collect your token and enjoy the complete programme.
            </small>
          </div>
        </div>
      </section>

      <section className={styles.final}>
        <div className={styles.wrap}>
          <div className={styles.eyebrow}>A fresh start awaits</div>
          <h2>
            Let’s Welcome 2027
            <br />
            with Gurukripa!
          </h2>
          <p>
            A New Year is not just about changing dates. It is about welcoming new possibilities, transforming
            perspectives and taking a step towards a more conscious and joyful life.
          </p>
          <p>
            Join us with your family and loved ones for this special celebration. Your presence will make this occasion
            even more special!
          </p>
          <a className={styles.btn} href="#register">
            Register Now
          </a>
          <div className={styles.blessing}>With the Divine Blessings of</div>
          <h3>Sadguru Sakshi Shree</h3>
        </div>
      </section>

      <div className={styles.strip}>
        <div className={`${styles.wrap} ${styles.foot}`}>
          <div>
            <b>SCIENCE DIVINE FOUNDATION</b>
            <p>A Flagship Initiative of Science Divine Foundation</p>
          </div>
          <div>
            <p>
              For enquiries:{" "}
              {PHONES.slice(0, 2).map((p, i) => (
                <span key={p}>
                  {i > 0 && " | "}
                  <a href={`tel:+91${p.replace(" ", "")}`}>{p}</a>
                </span>
              ))}
            </p>
            <p>
              {PHONES.slice(2).map((p, i) => (
                <span key={p}>
                  {i > 0 && " | "}
                  <a href={`tel:+91${p.replace(" ", "")}`}>{p}</a>
                </span>
              ))}
            </p>
          </div>
          <div className={styles.slogan}>Jagen Aur Jagayen!</div>
        </div>
      </div>
    </div>
  );
}
