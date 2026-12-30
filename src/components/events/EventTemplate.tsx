import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Camera, Check, Clock, HandHeart, MapPin, Navigation, Sparkles, Sun, Users, Utensils } from "lucide-react";
import { EVENTS, isEventOver } from "@/data/content";
import { EVENT_PAGES, PAST_GATHERINGS } from "@/data/event-pages";
import { ContactLocation, MAPS_URL, VENUE } from "./ContactLocation";
import { Countdown } from "./Countdown";
import { PhotoGallery } from "./PhotoGallery";
import { RegistrationForm } from "./RegistrationForm";
import styles from "./events.module.css";

const ICONS = [Sun, HandHeart, Sparkles, Utensils];

export function EventTemplate({ event }: { event: (typeof EVENTS)[number] }) {
  const page = EVENT_PAGES[event.slug] ?? {};
  const over = isEventOver(event);
  const heading = page.heading ?? event.title;
  const time = page.timeLabel ?? event.time;
  const photos = page.photos ?? [];
  const portrait = page.portrait;
  // Only the Dham has a known address and map; other venues are shown by name.
  const atDham = event.location.includes("Sakshi Dham");
  const startsAt = "startsAt" in event ? event.startsAt : undefined;
  // Structured data needs a date and a place; past one-off events without startsAt are skipped.
  const schema = startsAt && event.location
    ? {
        "@context": "https://schema.org",
        "@type": "Event",
        name: heading,
        startDate: event.time ? startsAt : startsAt.slice(0, 10),
        ...("endsAt" in event && event.endsAt && !event.time ? { endDate: event.endsAt.slice(0, 10) } : {}),
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: atDham ? "Siddha Sudarshan Sakshi Dham" : event.location,
          address: atDham ? VENUE : event.location,
        },
        image: [`https://sciencedivine.org${event.image}`],
        ...(event.description ? { description: event.description } : {}),
        organizer: { "@type": "Organization", name: "Science Divine Foundation", url: "https://sciencedivine.org" },
      }
    : null;

  return (
    <div className={styles.page}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
      <section className={`${styles.hero} ${portrait ? `${styles.heroRoyal} ${page.theme ? styles[page.theme] : ""}` : styles.heroDark}`}>
        {portrait ? (
          <div className={styles.glow} aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => <i key={i} />)}
          </div>
        ) : (
          <div className={styles.heroFull}>
            <Image src={page.heroImage ?? "/images/hero-sunrise-mountains.webp"} alt="" fill priority sizes="100vw" className={styles.heroImage} />
            <div className={styles.heroShade} />
          </div>
        )}
        <div className={`container-page ${portrait ? styles.royalGrid : ""}`}>
        <div className={styles.heroContent}>
          <Link href="/events" className={styles.back}><ArrowLeft size={15} /> All events</Link>
          <span className={styles.pill}>{over ? "Completed" : "✦ Science Divine Foundation presents"}</span>
          <h1>{heading}</h1>
          {page.hindi && <p className={styles.hindi} lang="hi">{page.hindi}</p>}
          {page.tagline && <h2>{page.tagline}</h2>}
          {(page.intro ?? [event.description].filter(Boolean)).map((p) => <p key={p}>{p}</p>)}
          <p className={styles.when}>
            <Calendar size={18} /> {event.date}
            {time && <><Clock size={18} /> {time}</>}
          </p>
          {!over && (
            <div className={styles.actions}>
              <a href="#register" className={styles.primary}>Register Now</a>
              {atDham && (
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={styles.ghost}>
                  <Navigation size={16} /> Get Directions
                </a>
              )}
            </div>
          )}
        </div>
        {portrait && (
          <figure className={styles.portrait}>
            <div className={styles.rings} aria-hidden="true" />
            <div className={styles.arch} aria-hidden="true" />
            <Image src={portrait.src} alt={portrait.alt} width={1205} height={1306} priority sizes="(max-width: 900px) 90vw, 560px" />
            <figcaption>Sadguru Sakshi Shree</figcaption>
          </figure>
        )}
        </div>
      </section>

      {!over && "startsAt" in event && event.startsAt && (
        <div className="container-page"><Countdown target={event.startsAt} /></div>
      )}

      {page.about && (
        <section className={`container-page ${styles.section} ${styles.split}`}>
          <div>
            <span className={styles.eyebrow}>About the Event</span>
            <h2>{page.about.title}</h2>
            {page.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
            {page.about.closing && <p className={styles.quote}>{page.about.closing}</p>}
          </div>
          {page.poster && <Image {...page.poster} alt={page.poster.alt} sizes="(max-width: 900px) 100vw, 560px" className={styles.poster} />}
        </section>
      )}

      {/* Events without an "about" block still show their invitation in full. */}
      {!page.about && page.poster && (
        <section className={`container-page ${styles.section}`}>
          <Image {...page.poster} alt={page.poster.alt} sizes="(max-width: 1100px) 100vw, 1000px" quality={85} className={`${styles.poster} ${styles.invite}`} />
        </section>
      )}

      {page.highlights && (
        <section className={styles.tinted}>
          <div className={`container-page ${styles.section}`}>
            <header className={styles.center}>
              <span className={styles.eyebrow}>Event Highlights</span>
              <h2>{page.highlights.title}</h2>
            </header>
            <div className={styles.cards}>
              {page.highlights.items.map((item, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <article key={item.title} className={styles.card}>
                    <span><Icon size={24} /></span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section id="gallery" className={`container-page ${styles.section}`}>
        <header className={styles.center}>
          <span className={styles.eyebrow}>{over ? "Photo Gallery" : "Glimpses from past gatherings"}</span>
          <h2>{over ? "Moments from the event" : "The joy of being together"}</h2>
        </header>
        {over && photos.length === 0 ? (
          <p className={styles.empty}><Camera size={20} /> Photos from this event will be added soon.</p>
        ) : (
          <PhotoGallery photos={photos.length ? photos : PAST_GATHERINGS.slice(0, 5)} />
        )}
      </section>

      {page.videoId && (
        <section className={`container-page ${styles.narrow}`}>
          <header className={styles.center}><h2>Watch the Event</h2></header>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${page.videoId}`}
            title={`${heading} video`}
            loading="lazy"
            allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className={styles.video}
          />
        </section>
      )}

      {page.press && (
        <section className={`container-page ${styles.section}`}>
          <header className={styles.center}><h2>In the News</h2></header>
          <div className={styles.press}>
            {page.press.map((p) => (
              <a key={p.src} href={p.src} target="_blank" rel="noopener noreferrer">
                <img src={p.src} alt={p.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </section>
      )}

      {!over && (
        <>
          <section className={`container-page ${styles.section}`}>
            <header className={styles.center}>
              <span className={styles.eyebrow}>Event Details</span>
              <h2>Mark Your Calendar!</h2>
            </header>
            <div className={styles.facts}>
              <article>
                <span><Calendar size={26} /></span>
                <small>Date</small>
                <h3>{event.date}</h3>
              </article>
              {time && (
                <article>
                  <span><Clock size={26} /></span>
                  <small>Time</small>
                  <h3>{time}</h3>
                </article>
              )}
              {event.location && (
                <article>
                  <span><MapPin size={26} /></span>
                  <small>Venue</small>
                  <h3>{atDham ? "Siddha Sudarshan Sakshi Dham" : event.location}</h3>
                  {atDham && <p>{VENUE}</p>}
                </article>
              )}
            </div>
          </section>

          {page.reasons && (
            <section className={styles.maroon}>
              <div className={`container-page ${styles.section} ${styles.narrow}`}>
                <header className={styles.center}>
                  <span className={styles.eyebrow}>Why should you join us?</span>
                  <h2>{page.reasons.title}</h2>
                </header>
                <ul className={styles.reasons}>
                  {page.reasons.items.map((r) => <li key={r}><Check size={18} /> {r}</li>)}
                </ul>
                {page.reasons.closing && <p className={styles.quote}>{page.reasons.closing}</p>}
              </div>
            </section>
          )}

          <section id="register" className={`${styles.registerBand} ${styles.anchor}`}>
            <div className={`container-page ${styles.section} ${styles.split}`}>
            <div>
              <span className={styles.eyebrow}>Registration</span>
              <h2>Be a Part of This Divine Celebration!</h2>
              {(page.registrationText ?? [`Fill in the registration form below to confirm your participation in ${heading}.`]).map((p) => <p key={p}>{p}</p>)}
              <p className={styles.chip}><Calendar size={16} /> {event.date}{time ? `  |  ${time}` : ""}</p>
              {page.note && <p className={styles.note}><Users size={18} /> {page.note}</p>}
            </div>
            <RegistrationForm events={[{ slug: event.slug, name: heading }]} />
            </div>
          </section>
        </>
      )}

      <ContactLocation showVenue={atDham || (over && !event.location)} />

      <section className={styles.final}>
        <div className="container-page">
          <span className={styles.lotus} aria-hidden="true">✦</span>
          {!over && page.closing && <h2>{page.closing.title}</h2>}
          {!over && page.closing?.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className={styles.signature}>With the Divine Blessings of<br /><b>Sadguru Sakshi Shree</b></p>
          {!over && <a href="#register" className={styles.primary}>Register Now</a>}
          <p>Science Divine Foundation<br /><em>A Flagship Initiative of Science Divine Foundation</em></p>
          <p className={styles.motto}>Jagen Aur Jagayen!</p>
        </div>
      </section>
    </div>
  );
}
