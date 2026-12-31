import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Flower2,
  Heart,
  MapPin,
  Mountain,
  Phone,
  PlayCircle,
  Users,
} from "lucide-react";
import { EventTemplate } from "@/components/events/EventTemplate";
import { EVENTS, isEventOver } from "@/data/content";
import { RetreatRegistrationForm } from "./RetreatRegistrationForm";
import s from "./retreat.module.css";

// This static route takes precedence over events/[slug] for this one event.
const event = EVENTS.find((e) => e.slug === "sakshi-sadhana-retreat-april-2027")!;
const art = "/images/events/retreat-abu";
export const revalidate = 3600;

export const metadata: Metadata = {
  title: `${event.title} | Science Divine Foundation`,
  description: event.description,
  alternates: { canonical: event.link },
  openGraph: { title: event.title, description: event.description, url: event.link, images: [{ url: event.image }] },
};

const PILLARS = [
  { icon: Flower2, lines: ["Spiritual", "Wisdom"] },
  { icon: Users, lines: ["Satsang &", "Sadhana"] },
  { icon: Heart, lines: ["Peace &", "Positivity"] },
  { icon: Mountain, lines: ["Serene", "Mount Abu"] },
];

const PHONES = ["98118 47375", "93508 13125"];

const MOOD_FEATURE = {
  src: `${art}/retreat-dhyan-hq.jpg`,
  pos: "center 70%",
  title: "Dhyan",
  text: "Go Deeper Within",
  alt: "Seven seekers in white meditating on a Mount Abu hilltop at golden sunrise",
};

const MOOD_CARDS = [
  { src: `${art}/retreat-diya-hq.jpg`, pos: "center 55%", title: "Divine Light", text: "Let the Divine Guide You", alt: "Glowing clay diyas with rose and marigold petals" },
  { src: `${art}/retreat-stillness-hq.jpg`, pos: "center 76%", title: "Stillness", text: "Find Peace in Silence", alt: "A wooden boat on calm golden Nakki Lake at dawn" },
  { src: `${art}/path-warm.webp`, pos: "center 62%", title: "Nature", text: "Reconnect with Nature", alt: "Golden sunbeams over a lush green forest path" },
  { src: `${art}/retreat-satsang-hq.jpg`, pos: "center 52%", title: "Satsang", text: "Feel the Divine Vibes", alt: "Evening outdoor courtyard satsang under warm fairy lights" },
];

const DETAILS = [
  {
    label: "When",
    title: "23rd – 25th April 2027",
    text: "Three peaceful days of Sadhana.",
    img: `${art}/retreat-mudra-hq.jpg`,
    pos: "center 22%",
    alt: "Serene woman meditating in Gyan Mudra at sunrise above Mount Abu",
  },
  {
    label: "Where",
    title: "Mount Abu",
    text: "Amid the hills of Rajasthan.",
    img: `${art}/retreat-abu-hills-hq.jpg`,
    pos: "center 55%",
    alt: "Aerial golden-hour view of Mount Abu hills and a white-marble hilltop temple",
  },
  {
    label: "Experience",
    title: "Meditation & Satsang",
    text: "In the divine presence of Sadguru Sakshi Shree.",
    img: `${art}/retreat-satsang-hq.jpg`,
    pos: "center 55%",
    alt: "Evening courtyard satsang gathering under warm glowing lights",
  },
];

function SectionHead({ kicker, title, accent, text }: { kicker: string; title: string; accent: string; text?: string }) {
  return (
    <header className={s.head}>
      <p className={s.eyebrow}>{kicker}</p>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {text && <p className={s.subRule}>{text}</p>}
    </header>
  );
}

export default function RetreatPage() {
  if (isEventOver(event)) return <EventTemplate event={event} />;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: "2027-04-23",
    endDate: "2027-04-25",
    description: event.description,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: event.location, address: event.location },
    image: [`https://sciencedivine.org${event.image}`],
    organizer: { "@type": "Organization", name: "Science Divine Foundation", url: "https://sciencedivine.org" },
  };

  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* SECTION 1: HERO (Modern Luxury Editorial UI/UX — Brand Burgundy & Gold + HD Retreat Showcase) */}
      <section className={s.hero}>
        <Image
          src="/images/events/retreat-slides/hero-temple.webp"
          alt="Temple with a saffron flag on a marble terrace above misty hills at sunrise"
          fill
          preload
          unoptimized
          sizes="100vw"
          className={s.heroPhoto}
        />
        <div className={s.heroPattern} aria-hidden="true" />
        <div className={s.heroGlow} aria-hidden="true" />

        <div className={`${s.container} ${s.heroInner}`}>
          <div className={s.heroText}>
            <p className={s.kicker}>Three Days in Mount Abu</p>
            <h1>
              Sakshi Sadhana <em>Retreat</em>
            </h1>
            <p className={s.lede}>
              Step away from the rush of daily life. Spend three peaceful days amid the hills of Mount Abu in meditation,
              satsang and the divine presence of <strong>Sadguru Sakshi Shree.</strong>
            </p>
            <div className={s.heroActions}>
              <a href="#register" className={s.heroPrimary}>
                Register Now{" "}
                <span>
                  <ArrowRight size={18} aria-hidden="true" />
                </span>
              </a>
              <a href="#mood" className={s.heroSecondary}>
                <PlayCircle size={19} aria-hidden="true" /> Explore Experience
              </a>
            </div>
            <ul className={s.chips}>
              <li>
                <Calendar aria-hidden="true" />
                <span>
                  <b>23rd – 25th April 2027</b>3 Days of Sadhana
                </span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>
                  <b>Mount Abu, Rajasthan</b>Amid Aravalli Hills
                </span>
              </li>
              <li>
                <Flower2 aria-hidden="true" />
                <span>
                  <b>Sadguru Sakshi Shree</b>Meditation &amp; Satsang
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className={s.waveWrap}>
          <div className={s.heroLine} aria-hidden="true" />
          <div className={s.pillarBar}>
            <ul className={s.container}>
              {PILLARS.map(({ icon: Icon, lines }) => (
                <li key={lines[0]}>
                  <Icon aria-hidden="true" />
                  <span>
                    {lines[0]}
                    <br />
                    {lines[1]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* UNIFIED SEAMLESS CANVAS FOR SECTIONS 2, 3 & 4 */}
      <div className={s.canvas}>
        <div className={s.canvasHorizon} aria-hidden="true">
          <Image src={`${art}/light-brand-abu.jpg`} alt="" fill unoptimized sizes="100vw" />
        </div>

        {/* SECTION 2: THE MOOD OF THE RETREAT */}
        <section id="mood" className={s.sectionBlock}>
          <div className={s.container}>
            <SectionHead
              kicker="The mood of the retreat"
              title="Pause, breathe and turn"
              accent="within"
              text="A journey of inner peace, divine connection and spiritual bliss"
            />

            <div className={s.mosaic}>
              <a href="#register" className={`${s.mosaicCard} ${s.mosaicFeature}`}>
                <Image
                  src={MOOD_FEATURE.src}
                  alt={MOOD_FEATURE.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 800px"
                  style={{ objectPosition: MOOD_FEATURE.pos }}
                />
                <div className={s.mosaicFeatureHead}>
                  <div>
                    <b>{MOOD_FEATURE.title}</b>
                    <span>{MOOD_FEATURE.text}</span>
                  </div>
                </div>
              </a>

              {MOOD_CARDS.map(({ src, pos, title, text, alt }) => (
                <a key={title} href="#register" className={s.mosaicCard}>
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    unoptimized
                    sizes="(max-width: 900px) 100vw, 600px"
                    style={{ objectPosition: pos }}
                  />
                  <span className={s.caption}>
                    <b>{title}</b>
                    {text}
                  </span>
                  <span className={s.go} aria-hidden="true">
                    <ArrowRight size={17} />
                  </span>
                </a>
              ))}
            </div>

            <div className={s.ctaDivider}>
              <a href="#register" className={s.ctaPill}>
                Register Now <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 3: EVENT DETAILS */}
        <section id="details" className={s.sectionBlock}>
          <div className={s.container}>
            <SectionHead kicker="Event details" title="Mark your" accent="calendar" />

            <div className={s.cards}>
              {DETAILS.map(({ label, title, text, img, pos, alt }) => (
                <article key={label}>
                  <div className={s.cardArt}>
                    <Image
                      src={img}
                      alt={alt}
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 600px"
                      style={{ objectPosition: pos }}
                    />
                    <svg viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
                      <path fill="#fffaf0" d="M0 10 C 110 46, 290 46, 400 10 V44 H0 Z" />
                      <path fill="none" stroke="#d4af37" strokeWidth="3" d="M0 10 C 110 46, 290 46, 400 10" />
                    </svg>
                  </div>
                  <small className={s.cardLabel}>{label}</small>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>

            <div className={s.ctaDivider}>
              <a href="#register" className={s.ctaPill}>
                <Flower2 size={19} aria-hidden="true" /> Join the Retreat <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 4: RESERVE YOUR PLACE + HAVE A QUESTION */}
        <section className={s.sectionBlockLast}>
          <div className={s.container}>
            <SectionHead
              kicker="Reserve your place"
              title="Join the"
              accent="Retreat"
              text="Share your details to confirm your participation in the retreat."
            />

            <div id="register" className={s.registerCard}>
              <div className={s.registerArt}>
                <Image
                  src={`${art}/hero-brand-abu.jpg`}
                  alt="Golden sunrise over Mount Abu hills with marble temple and seekers meditating"
                  fill
                  unoptimized
                  sizes="(max-width: 900px) 100vw, 800px"
                  style={{ objectPosition: "68% center" }}
                />
              </div>

              <div className={s.formPane}>
                <RetreatRegistrationForm slug={event.slug} name={event.title} />
              </div>
            </div>

            <div id="contact" className={s.contactRow}>
              <div className={s.contactText}>
                <h2>
                  Have a <em>question?</em>
                </h2>
                <p>Call us for registration and retreat enquiries.</p>
              </div>
              <ul>
                {PHONES.map((phone) => (
                  <li key={phone}>
                    <a href={`tel:+91${phone.replace(" ", "")}`}>
                      <span className={s.phoneIcon}>
                        <Phone size={17} aria-hidden="true" />
                      </span>
                      <span>
                        <small>Call</small>
                        {phone}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
