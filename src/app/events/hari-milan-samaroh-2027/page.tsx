import type { Metadata } from "next";
import { VENUE } from "@/components/events/ContactLocation";
import { StudioLanding } from "@/components/events/hari-milan/StudioLanding";
import { EVENTS } from "@/data/content";

// This static route takes precedence over events/[slug] for this one event.
const event = EVENTS.find((e) => e.slug === "hari-milan-samaroh-2027")!;

export const metadata: Metadata = {
  title: "Holi Milan Samaroh 2027 | Science Divine Foundation",
  description:
    "Holi Milan Samaroh on Sunday, 07 March 2027, 10:00 AM onwards at Siddha Sudarshan Sakshi Dham, Ghaziabad, in the divine presence of Sadguru Sakshi Shree.",
  alternates: { canonical: event.link },
  openGraph: { title: "Holi Milan Samaroh 2027", url: event.link, images: [{ url: event.image }] },
};

export default function HariMilanSamarohPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Holi Milan Samaroh 2027",
    startDate: "2027-03-07T10:00:00+05:30",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: "Siddha Sudarshan Sakshi Dham", address: VENUE },
    image: [`https://sciencedivine.org${event.image}`],
    organizer: { "@type": "Organization", name: "Science Divine Foundation", url: "https://sciencedivine.org" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <StudioLanding />
    </>
  );
}
