import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { ContactLocation } from "@/components/events/ContactLocation";
import { Countdown } from "@/components/events/Countdown";
import { PhotoGallery } from "@/components/events/PhotoGallery";
import { RegistrationForm } from "@/components/events/RegistrationForm";
import styles from "@/components/events/events.module.css";
import { EVENTS, isEventOver } from "@/data/content";
import { PAST_GATHERINGS } from "@/data/event-pages";
import { eventStatus, formatEventDate, formatEventTime } from "@/lib/events";
import { listPublishedEvents } from "@/lib/events.server";

// Hourly, so finished events move to "Previous" without a deploy.
export const revalidate = 3600;

type Card = { slug: string; title: string; description: string; date: string; time: string; location: string; image: string; href: string; canRegister: boolean };

// Built-in events listed here. Older one-off pages stay reachable but are not listed.
const builtIn = EVENTS.filter((e) => e.link === `/events/${e.slug}`);

function Tile({ event: e, over }: { event: Card; over: boolean }) {
  return (
    <article className={styles.tile}>
      <Link href={e.href} className={styles.tileImage} aria-label={e.title} tabIndex={-1}>
        {/* Uploaded admin images may live on any host, so only local ones are optimised. */}
        {e.image.startsWith("/") ? (
          <Image src={e.image} alt={e.title} fill quality={85} sizes="(max-width: 700px) 100vw, 420px" />
        ) : (
          <img src={e.image} alt={e.title} loading="lazy" />
        )}
      </Link>
      <div className={styles.tileBody}>
        <span className={styles.badge}>{over ? "Completed" : "Upcoming"}</span>
        <p className={styles.tileDate}><Calendar size={14} /> {e.time ? `${e.date}  |  ${e.time}` : e.date}</p>
        <h3>{e.title}</h3>
        {e.description && <p>{e.description}</p>}
        {e.location && <p className={styles.tileVenue}><MapPin size={14} /> {e.location}</p>}
        <div className={styles.tileActions}>
          <Link href={e.href} className={styles.ghost}>{over ? "Know More" : "View Details"}</Link>
          {(over || e.canRegister) && (
            <Link href={`${e.href}#${over ? "gallery" : "register"}`} className={styles.primary}>
              {over ? "View Gallery" : "Register Now"} <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default async function Page() {
  // Events added from /admin/events are listed alongside the built-in ones.
  const admin = (await listPublishedEvents()).map((e) => ({
    over: eventStatus(e) === "Completed",
    card: {
      slug: e.slug, title: e.title, description: e.subtitle || e.description, date: formatEventDate(e.starts_at),
      time: formatEventTime(e.starts_at), location: e.location ?? "", image: e.image_url, href: `/events/${e.slug}`, canRegister: false,
    },
  }));
  const all = [
    ...builtIn.map((e) => ({ over: isEventOver(e), card: { ...e, href: e.link, canRegister: true } as Card })),
    ...admin,
  ];
  const upcoming = all.filter((e) => !e.over).map((e) => e.card);
  const previous = all.filter((e) => e.over).map((e) => e.card);
  const next = builtIn.find((e) => !isEventOver(e));

  return (
    <div className={styles.page}>
      <section className={`${styles.hero} ${styles.heroDark} ${styles.landing}`}>
        <div className={styles.heroFull}>
          <Image src="/mahotsav/images/gallery/glimpse-1.jpg" alt="" fill priority sizes="100vw" className={styles.heroImage} />
          <div className={styles.heroShade} />
        </div>
        <div className={`container-page ${styles.heroContent}`}>
          <span className={styles.pill}>✦ Jagen Aur Jagayen!</span>
          <h1>Moments of Wisdom, Spirituality &amp; Divine Togetherness</h1>
          <p>Discover upcoming celebrations, spiritual gatherings and transformative experiences with Sadguru Sakshi Shree.</p>
          {next && <p className={`${styles.when} ${styles.next}`}><Calendar size={18} /> Next: {next.title}, {next.date}</p>}
          <div className={styles.actions}>
            <a href="#upcoming" className={styles.primary}>Explore Upcoming Events</a>
            <a href="#past" className={styles.ghost}>Explore Past Events</a>
          </div>
        </div>
      </section>

      {next && "startsAt" in next && next.startsAt && (
        <div className="container-page"><Countdown target={next.startsAt} /></div>
      )}

      <section id="upcoming" className={`container-page ${styles.section} ${styles.anchor}`}>
        <header className={styles.center}>
          <span className={styles.eyebrow}>Discover our gatherings</span>
          <h2>Upcoming Events</h2>
        </header>
        <div className={styles.tiles}>{upcoming.map((e) => <Tile key={e.slug} event={e} over={false} />)}</div>
      </section>

      <section id="past" className={`${styles.tinted} ${styles.anchor}`}>
        <div className={`container-page ${styles.section}`}>
          <header className={styles.center}>
            <span className={styles.eyebrow}>Relive our gatherings</span>
            <h2>Previous Events</h2>
          </header>
          <div className={styles.tiles}>{previous.map((e) => <Tile key={e.slug} event={e} over />)}</div>
        </div>
      </section>

      <section id="gallery" className={`container-page ${styles.section}`}>
        <header className={styles.center}>
          <span className={styles.eyebrow}>Photo Gallery</span>
          <h2>Glimpses from past gatherings</h2>
        </header>
        <PhotoGallery photos={PAST_GATHERINGS} />
      </section>

      {upcoming.length > 0 && next && (
        <section id="register" className={`${styles.tinted} ${styles.anchor}`}>
          <div className={`container-page ${styles.section} ${styles.split}`}>
            <div>
              <span className={styles.eyebrow}>Registration</span>
              <h2>Reserve your place</h2>
              <p>Choose an event and share your details to confirm your participation.</p>
            </div>
            <RegistrationForm events={upcoming.filter((e) => e.canRegister).map((e) => ({ slug: e.slug, name: `${e.title} (${e.date})` }))} />
          </div>
        </section>
      )}

      <ContactLocation />
    </div>
  );
}
