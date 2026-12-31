import { MapPin, Navigation, Phone } from "lucide-react";
import styles from "./events.module.css";

export const PHONES = ["98118 47375", "93508 13125"];
export const VENUE = "9, Avantika, Chiranjiv Vihar, Ghaziabad, Uttar Pradesh 201002";
const PLACE = encodeURIComponent(`Siddha Sudarshan Sakshi Dham, ${VENUE}`);
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${PLACE}`;

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${PLACE}&output=embed`;

/** showVenue is false for events held elsewhere, so the Dham map isn't shown as their venue. */
export function ContactLocation({ showVenue = true }: { showVenue?: boolean }) {
  return (
    <section id="contact" className={`container-page ${styles.section} ${styles.split}`}>
      <div>
        <span className={styles.eyebrow}>Contact &amp; Location</span>
        <h2>{showVenue ? "Visit Siddha Sudarshan Sakshi Dham" : "Contact Us"}</h2>
        {showVenue && <p className={styles.address}><MapPin size={18} /> {VENUE}</p>}
        <p>For registration &amp; event enquiries:</p>
        <div className={`${styles.phones} ${styles.contactPhones}`}>
          {PHONES.map((p) => (
            <a key={p} href={`tel:+91${p.replace(" ", "")}`}><Phone size={15} /> {p}</a>
          ))}
        </div>
        {showVenue && (
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={styles.primary}>
            <Navigation size={16} /> Get Directions
          </a>
        )}
      </div>
      {showVenue && (
        <iframe className={styles.map} src={MAP_EMBED_URL} title="Map to Siddha Sudarshan Sakshi Dham" loading="lazy" />
      )}
    </section>
  );
}
