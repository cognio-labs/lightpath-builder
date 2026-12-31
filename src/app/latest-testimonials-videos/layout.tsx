import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonial Videos | Science Divine",
  description: "Watch how Sakshi Shree’s teachings on meditation and self-realization have changed lives around the world.",
  alternates: { canonical: "/latest-testimonials-videos" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
