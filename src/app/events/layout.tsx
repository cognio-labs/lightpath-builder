import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events | Science Divine Foundation",
  description: "Explore upcoming Science Divine Foundation events and gatherings.",
  alternates: { canonical: "/events" },
  openGraph: { title: "Events | Science Divine Foundation", url: "/events", images: ["/images/science-divine-og.png"] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
