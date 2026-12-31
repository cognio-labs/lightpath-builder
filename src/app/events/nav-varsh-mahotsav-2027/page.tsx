import type { Metadata } from "next";
import Image from "next/image";
import { Bell, Calendar, Clock, Crown, Flower2, Gem, Handshake, MapPin, Medal, Navigation, Sparkles } from "lucide-react";
import { MAP_EMBED_URL, MAPS_URL, VENUE } from "@/components/events/ContactLocation";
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

const ART = "/images/events/nav-varsh";

// Real photographs of Sadguru Sakshi Shree and the sangat.
function Art({ name, ext = "webp", w, h, alt, className, preload }: { name: string; ext?: string; w: number; h: number; alt: string; className?: string; preload?: boolean }) {
  return <Image src={`${ART}/${name}.${ext}`} alt={alt} width={w} height={h} preload={preload} sizes="(max-width: 900px) 90vw, 620px" className={className ?? styles.art} />;
}

const WELCOME = [
  { title: "Transformative Celebration", text: "A sacred new year gathering that elevates the soul and renews the spirit" },
  { title: "Divine Wisdom", text: "Guided by the timeless teachings of Sadguru Sakshi Shree" },
  { title: "Sacred Togetherness", text: "Uniting seekers in meditation, discourse, and spiritual communion" },
];

const EXPERIENCE = [
  { art: "gurudev-dhyan", w: 600, h: 600, title: "Meditation & Discourse", text: "Deep spiritual practices rooted in Gurudev’s transformative teachings" },
  { art: "gurudev-ashirwad", w: 600, h: 600, title: "Gurudev’s Blessings", text: "Direct divine grace and personal spiritual guidance from Sadguru Sakshi Shree" },
  { art: "gurudev-pravachan", w: 600, h: 600, title: "Inspirational Satsang", text: "Uplifting spiritual wisdom shared in sacred community" },
  { art: "prasad-sangat", w: 600, h: 600, title: "Prasad & Togetherness", text: "Sacred communion and joyful community celebration" },
];

const DETAILS = [
  { Icon: Sparkles, label: "Event", value: "Science Divine Foundation New Year Festival 2027", wide: true },
  { Icon: Calendar, label: "Sunday", value: "03 January 2027" },
  { Icon: Clock, label: "Time", value: "10:00 AM Onwards" },
  { Icon: MapPin, label: "Venue", value: `Siddha Sudarshan Sakshi Dham, ${VENUE}`, wide: true },
];

const SPONSOR = [
  { title: "Conscious Audience", text: "Reach spiritually aware, high-value individuals and families" },
  { title: "Divine Brand Alignment", text: "Associate your brand with purpose, transformation, and higher values" },
  { title: "Premium Visibility", text: "Exclusive presence across a luxury spiritual community" },
  { title: "Meaningful Impact", text: "Directly support seekers’ spiritual journeys and inner growth" },
];

const HIGHLIGHTS = [
  { Icon: Flower2, title: "Personal Guidance", text: "Gurudev Sakshi Shree’s direct blessings and intimate spiritual counsel" },
  { Icon: Bell, title: "Immersive Sessions", text: "Deep meditation and sacred discourse in a sanctified environment" },
  { Icon: Gem, title: "Premium Setting", text: "Authentic spiritual experience in an exquisitely curated sanctuary" },
  { Icon: Handshake, title: "Exclusive Networking", text: "Connect with a discerning, conscious community of spiritual leaders" },
];

const TIERS = [
  { name: "Platinum", Icon: Crown, color: "#6b7a8f", presence: "Exclusive, top-tier brand prominence", benefits: "VIP recognition, premium placement, exclusive privileges" },
  { name: "Gold", Icon: Medal, color: "#b8860b", presence: "Premium multi-channel visibility", benefits: "Speaking opportunity, prominent branding, community access" },
  { name: "Silver", Icon: Medal, color: "#8a8f96", presence: "Featured branding across event", benefits: "Community engagement, event collateral, digital presence" },
  { name: "Bronze", Icon: Medal, color: "#a5622a", presence: "Event support visibility", benefits: "Brand acknowledgment, logo placement, gratitude recognition" },
];

const JOIN = [
  { title: "Reserve Your Presence", text: "Secure your place at this once-in-a-year transformative festival" },
  { title: "Be Part of a Global Movement", text: "Join thousands of seekers in a worldwide wave of spiritual awakening" },
  { title: "Experience Divine Grace", text: "Receive Gurudev’s blessings and personal spiritual guidance firsthand" },
  { title: "Connect with Us", text: "Reach out today for sponsorship packages and registration details" },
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
        <div className={`${styles.heroWrap} ${styles.split} ${styles.heroSplit}`}>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>नव वर्ष महोत्सव • New Beginnings</p>
            <h1>
              Science Divine Foundation
              <br />
              New Year Festival 2027
            </h1>
            <p className={styles.lead}>A Premium Spiritual Celebration for the Conscious Soul</p>
            <p className={styles.heroText}>
              Begin the new year not just with a new calendar, but with a new consciousness. Come with your family and
              welcome 2027 in meditation, satsang and Gurudev’s loving blessings, so that every day ahead is filled
              with peace, good health and joy.
            </p>
            <ul className={styles.chips}>
              <li>Sunday, 03 January 2027</li>
              <li>10:00 AM Onwards</li>
              <li>Sakshi Dham, Ghaziabad</li>
            </ul>
            <div className={styles.actions}>
              <a className={styles.btn} href="#register">Reserve Your Presence</a>
              <a className={`${styles.btn} ${styles.outline}`} href="#sponsorship">Become a Sponsor</a>
            </div>
          </div>
          <Art name="gurudev-hero-white" ext="png" w={1294} h={1620} alt="Sadguru Sakshi Shree smiling, in a white shawl with red embroidery" className={`${styles.art} ${styles.heroArt}`} preload />
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} id="about">
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <h2>Welcome 2027 with Gurudev’s Divine Blessings</h2>
            <div className={styles.welcome}>
              {WELCOME.map((c) => (
                <article key={c.title} className={styles.box}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>
          <Art name="satsang-blessing" w={1200} h={900} alt="Sadguru Sakshi Shree blessing seekers gathered at a satsang" />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.wrap}>
          <h2 className={styles.center}>The Festival Experience</h2>
          <div className={styles.four}>
            {EXPERIENCE.map((c) => (
              <article key={c.title} className={`${styles.box} ${styles.experience}`}>
                <Art name={c.art} w={c.w} h={c.h} alt="" className={styles.medallion} />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`}>
        <div className={`${styles.wrap} ${styles.split} ${styles.artFirst}`}>
          <Art name="gurudev-vaani" w={1113} h={773} alt="Sadguru Sakshi Shree speaking with a raised hand" className={`${styles.art} ${styles.speaking}`} />
          <div>
            <div className={styles.two}>
              {SPONSOR.map((c) => (
                <article key={c.title} className={styles.box}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="highlights">
        <div className={`${styles.wrap} ${styles.split}`}>
          <div>
            <h2>Event Highlights</h2>
            <ul className={styles.highlights}>
              {HIGHLIGHTS.map(({ Icon, title, text }) => (
                <li key={title}>
                  <span><Icon aria-hidden="true" /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Art name="gurudev-margdarshan" w={1200} h={900} alt="Sadguru Sakshi Shree delivering a discourse among flowers" />
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} id="details">
        <div className={styles.wrap}>
          <div className={styles.split}>
            <div className={styles.detailPanel}>
              <header className={styles.detailHead}>
                <p>Save the Date</p>
                <h2>Event Details</h2>
                <span className={styles.ornament} aria-hidden="true"><Flower2 /></span>
              </header>
              <div className={styles.detailBody}>
                <dl>
                  {DETAILS.map(({ Icon, label, value, wide }) => (
                    <div key={label} className={wide ? styles.wide : undefined}>
                      <span><Icon aria-hidden="true" /></span>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
                <a className={styles.btn} href={MAPS_URL} target="_blank" rel="noopener noreferrer"><Navigation aria-hidden="true" />Get Directions</a>
              </div>
            </div>
            <Art name="gurudev-swagat" w={800} h={1000} alt="Sadguru Sakshi Shree smiling in a yellow kurta" />
          </div>
        </div>
      </section>

      <section className={styles.section} id="sponsorship">
        <div className={styles.wrap}>
          <h2 className={styles.center}>Sponsorship Opportunities</h2>
          <p className={`${styles.lead} ${styles.center}`}>Choose the tier that best aligns your brand with this sacred celebration</p>
          <table className={styles.tiers}>
            <thead>
              <tr><th>Tier</th><th>Brand Presence</th><th>Key Benefits</th></tr>
            </thead>
            <tbody>
              {TIERS.map(({ name, Icon, color, presence, benefits }) => (
                <tr key={name}>
                  <th scope="row"><Icon aria-hidden="true" style={{ color }} />{name}</th>
                  <td data-label="Brand Presence">{presence}</td>
                  <td data-label="Key Benefits">{benefits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`}>
        <div className={`${styles.wrap} ${styles.split} ${styles.artFirst}`}>
          <Art name="sangat-utsav" w={1200} h={900} alt="A large gathering of devotees raising their hands in celebration" />
          <div>
            <h2>Join the Celebration</h2>
            <div className={styles.join}>
              {JOIN.map((c) => (
                <article key={c.title} className={styles.box}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.register} id="register">
        <div className={`${styles.wrap} ${styles.registerGrid}`}>
          <div className={styles.registerCopy}>
            <p className={styles.eyebrow}>Registration Open</p>
            <h2>Be a Part of This Divine Celebration!</h2>
            <p>
              Reserve your presence at the New Year Festival 2027 and celebrate the beginning of a beautiful year in the
              divine company of Sadguru Sakshi Shree.
            </p>
            <p>
              Fill in the registration form to share your participation details. Our team can follow up with event
              information.
            </p>
            <ul className={styles.registerFacts}>
              <li><Calendar aria-hidden="true" />Sunday, 03 January 2027</li>
              <li><Clock aria-hidden="true" />10:00 AM Onwards</li>
              <li><MapPin aria-hidden="true" />Siddha Sudarshan Sakshi Dham, Ghaziabad</li>
            </ul>
          </div>
          <div className={styles.formWrap}>
            <header className={styles.detailHead}>
              <h3>Register Your Presence</h3>
              <span className={styles.ornament} aria-hidden="true"><Flower2 /></span>
            </header>
            <div className={styles.formBody}>
              <RegistrationForm events={[{ slug: event.slug, name: "New Year Festival 2027" }]} />
              <small className={styles.formNote}>
                Please arrive on time to collect your token and enjoy the complete programme.
              </small>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`}>
        <div className={`${styles.wrap} ${styles.split} ${styles.artFirst}`}>
          <Art name="gurudev-ashram" w={515} h={644} alt="Sadguru Sakshi Shree in a cream shawl on an ashram lawn below the hills" className={`${styles.art} ${styles.portrait}`} />
          <div className={styles.final}>
            <h2>Let’s Welcome 2027 with Gurukripa</h2>
            <p className={styles.lead}>
              Science Divine Foundation invites you to be part of this extraordinary spiritual celebration. Reserve your
              presence today and step into the light of divine grace.
            </p>
            <p className={styles.note}>
              For sponsorship inquiries and registration, contact the Science Divine Foundation team. Your partnership
              transforms lives.
            </p>
            <p className={styles.center}><a className={styles.btn} href="#register">Register Now</a></p>
          </div>
        </div>
      </section>

      <section className={styles.section} id="location">
        <div className={styles.wrap}>
          <h2 className={styles.center}>Location</h2>
          <iframe className={styles.map} src={MAP_EMBED_URL} title="Map to Siddha Sudarshan Sakshi Dham" loading="lazy" />
        </div>
      </section>
    </div>
  );
}
