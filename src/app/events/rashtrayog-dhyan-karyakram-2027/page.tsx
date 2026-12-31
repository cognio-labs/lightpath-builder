import type { Metadata } from "next";
import Image from "next/image";
import { Calendar, Clock, HeartPulse, MapPin, ShieldCheck, Soup, Sun, Users, Utensils } from "lucide-react";
import { MAPS_URL, VENUE } from "@/components/events/ContactLocation";
import { RegistrationForm } from "@/components/events/RegistrationForm";
import { EVENTS } from "@/data/content";
import s from "./rashtrayog.module.css";

// This static route takes precedence over events/[slug] for this one event.
const event = EVENTS.find((e) => e.slug === "rashtrayog-dhyan-karyakram-2027")!;
const art = "/images/events/rashtrayog";
const gallery = "/mahotsav/images/gallery";
const name = "Rashtrayog Evam Dhyan Ka Adbhut Karyakram";

export const metadata: Metadata = {
  title: "National Consciousness Meditation Practice 2027 | Science Divine Foundation",
  description:
    "Rashtrayog Evam Dhyan Ka Adbhut Karyakram on Sunday, 04 April 2027, 10:00 AM onwards at Siddha Sudarshan Sakshi Dham, Ghaziabad, with Sadguru Sakshi Shree.",
  alternates: { canonical: event.link },
  openGraph: { title: name, url: event.link, images: [{ url: event.image }] },
};

function Meditator() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="4.5" r="2.6" />
      <path d="M12 8c-2.4 0-3.6 1.3-4.1 3.4L6.6 15l-2.9 2.1c-.8.7-.2 1.7.8 1.5l3.9-1.4L10 15l.2 2.6-4 2.2c-1 .7-.5 1.9.8 1.9h10c1.3 0 1.8-1.2.8-1.9l-4-2.2L14 15l1.6 2.2 3.9 1.4c1 .2 1.6-.8.8-1.5L17.4 15l-1.3-3.6C15.6 9.3 14.4 8 12 8Z" />
    </svg>
  );
}

const HIGHLIGHTS = [
  { icon: Meditator, lines: ["Guided Meditation", "by Sadguru", "Sakshi Shree"] },
  { icon: HeartPulse, lines: ["Yoga for Body,", "Mind & Soul"] },
  { icon: Sun, lines: ["Spiritual Discourses", "& Divine Wisdom"] },
  { icon: Soup, lines: ["Divine Healing", "& Energy Cleansing"] },
  { icon: Users, lines: ["Collective Prayer", "for World Peace"] },
  { icon: Utensils, lines: ["Satvik Prasad", "& Refreshments"] },
];

const REASONS = [
  "Experience profound inner peace and clarity",
  "Strengthen body, mind and inner consciousness",
  "Learn authentic Yoga & Meditation techniques",
  "Receive blessings and positive energy",
  "Connect with like-minded spiritual seekers",
  "Contribute towards a peaceful and harmonious society",
];

const GLIMPSES = ["glimpse-3", "glimpse-1", "glimpse-4", "glimpse-7", "glimpse-5"];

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
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className={s.sheet}>
        <div className={s.in}>
          <section className={s.hero}>
            {/* Text-free artwork and portrait; every word and button on top is real HTML. */}
            <div className={s.heroArt}>
              <Image src="/images/events/rashtrayog-temple-lake.webp" alt="" fill unoptimized loading="eager" sizes="100vw" className={s.artBg} />
              <div className={s.seat}>
                <Image src="/images/events/rashtrayog-seat.webp" alt="" fill loading="eager" unoptimized />
              </div>
              <div className={s.guru}>
                <Image src="/images/events/rashtrayog-guru.webp" alt="Sadguru Sakshi Shree in meditation" fill unoptimized loading="eager" sizes="(max-width: 1023px) 90vw, 45vw" />
              </div>
            </div>
            <div className={s.heroInner}>
              <div className={s.copy}>
                <p className={s.intro}>An extraordinary programme of<br />National Yoga &amp; Meditation</p>
                <h1>National<br />Consciousness</h1>
                <span className={s.ribbon}>Meditation Practice</span>
                <ul className={s.facts}>
                  <li><span><Calendar aria-hidden="true" /></span><b>Sunday,<br />04 April 2027</b></li>
                  <li><span><Clock aria-hidden="true" /></span><b>10:00 AM</b>Onwards</li>
                  <li><span><MapPin aria-hidden="true" /></span><b>Sakshi Dham,</b>Ghaziabad</li>
                </ul>
                <a href="#register" className={`${s.cta} ${s.heroCta}`}>Register Now</a>
              </div>
            </div>
          </section>

          <p className={s.band}><span>Awaken your inner strength with Yoga, Meditation &amp; Spiritual Wisdom</span></p>

          <div className={s.duo}>
            <section className={s.panel}>
              <h2>Event Highlights</h2>
              <ul className={s.highlights}>
                {HIGHLIGHTS.map(({ icon: Icon, lines }) => (
                  <li key={lines[0]}>
                    <span><Icon /></span>
                    <p>{lines.map((l) => <span key={l}>{l}</span>)}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className={`${s.panel} ${s.why}`}>
              <h2>Why Should You Join Us?</h2>
              <ul>
                {REASONS.map((r) => <li key={r}>{r}</li>)}
              </ul>
              <div className={s.mandala}>
                <Image src={`${art}/mandala.webp`} alt="" fill sizes="240px" />
              </div>
            </section>
          </div>

          <div className={s.trio}>
            <section className={s.details}>
              <h2>Event Details</h2>
              <dl>
                <div><Calendar aria-hidden="true" /><dt>Date</dt><dd>Sunday, 04 April 2027</dd></div>
                <div><Clock aria-hidden="true" /><dt>Time</dt><dd>10:00 AM Onwards</dd></div>
                <div><MapPin aria-hidden="true" /><dt>Venue</dt><dd>Sakshi Dham, Ghaziabad</dd></div>
              </dl>
              <div className={s.temple}>
                <Image src={`${art}/mandir-sunrise.jpg`} alt="White-marble temple bathed in golden sunrise with marigold garlands and glowing diyas" fill sizes="(max-width: 800px) 100vw, 580px" />
              </div>
            </section>
            <section className={s.mark}>
              <div className={s.flank}><span className={s.seal}><Calendar aria-hidden="true" /></span></div>
              <h2>Mark Your Calendar!</h2>
              <p>Join us for a life-transforming experience of Yoga, Meditation and Divine Wisdom.</p>
              <h3>Siddha Sudarshan<br />Sakshi Dham</h3>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"><MapPin size={14} aria-hidden="true" /> {VENUE}</a>
              <div className={s.markTemple}>
                <Image src={`${art}/mandir-sunrise.jpg`} alt="" fill sizes="(max-width: 800px) 100vw, 600px" />
              </div>
            </section>
            <section id="register" className={s.form}>
              <h2>Registration Form</h2>
              <RegistrationForm compact icons events={[{ slug: event.slug, name }]} />
              <p><ShieldCheck aria-hidden="true" /><span>Your information is safe with us.<br />Limited Seats. Register Now!</span></p>
            </section>
          </div>

          <section className={s.glimpses}>
            <h2>A Glimpse of Divine Celebration</h2>
            <div>
              {GLIMPSES.map((g) => (
                <a key={g} href={`${gallery}/${g}.jpg`} target="_blank" rel="noopener noreferrer">
                  <Image src={`${gallery}/${g}.jpg`} alt="Devotees at a Science Divine gathering" fill sizes="(max-width: 800px) 50vw, 230px" />
                </a>
              ))}
            </div>
          </section>

          <footer className={s.closing}>
            <div className={s.embrace}>
              <div>
                <h2>Let’s Embrace a<br />Peaceful and Positive Life!</h2>
                <p>Together, let’s create a conscious, peaceful<br />and prosperous nation.</p>
              </div>
              <div className={s.org}>
                <b>Science Divine</b>Foundation
                <i>The Science of Divine Living</i>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
