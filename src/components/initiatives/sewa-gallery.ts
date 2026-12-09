export type GalleryItem = { src: string; alt: string; caption: string };

export type GalleryContent = {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  items: GalleryItem[];
};

const base = "/images/swasthya-seva/gallery";

// Only initiatives listed here get a gallery section below the closing banner.
export const sewaGalleries: Record<string, GalleryContent> = {
  health: {
    eyebrow: "GLIMPSES OF SERVICE",
    titleLead: "Healing Hands,",
    titleAccent: "Caring Hearts",
    subtitle: "Moments from our Swasthya Sewa health camps, where check-ups and compassionate care reach people close to home.",
    items: [
      { src: `${base}/health-1.webp`, alt: "Doctors at a free blood donation camp organised by the Foundation", caption: "Voluntary blood donation camp" },
      { src: `${base}/health-2.webp`, alt: "Doctor consulting at a Preventive Healthcare Camp", caption: "Preventive Healthcare Camp" },
      { src: `${base}/health-3.webp`, alt: "Blood pressure check-up for an elderly patient", caption: "Blood pressure check-ups" },
      { src: `${base}/health-4.webp`, alt: "A health worker checking a patient at the camp", caption: "Care at every step" },
      { src: `${base}/health-5.webp`, alt: "Doctors and volunteers at the camp hall", caption: "Doctors and volunteers, together" },
      { src: `${base}/health-6.webp`, alt: "A patient being consulted by a doctor", caption: "Listening with compassion" },
      { src: `${base}/health-7.webp`, alt: "Patients waiting with their health records at the camp", caption: "Every visitor, welcomed" },
      { src: `${base}/health-8.webp`, alt: "Community members at the preventive health camp", caption: "Community health, close to home" },
      { src: `${base}/health-9.webp`, alt: "A volunteer noting a patient's details", caption: "Patient care, with attention" },
      { src: `${base}/health-10.webp`, alt: "A nurse checking blood pressure at the camp", caption: "Simple tests that matter" },
    ],
  },
};
