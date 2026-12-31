import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Courses | Science Divine Foundation",
  description: "Explore Science Divine Foundation courses in meditation and personal growth.",
  alternates: { canonical: "/courses" },
  openGraph: {
    title: "Courses | Science Divine Foundation",
    description: "Explore Science Divine Foundation courses in meditation and personal growth.",
    url: "/courses",
    images: ["/images/science-divine-og.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
