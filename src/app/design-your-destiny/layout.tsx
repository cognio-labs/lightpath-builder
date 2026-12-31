import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Your Destiny | Science Divine Foundation",
  description: "Explore the Design Your Destiny course by Science Divine Foundation.",
  alternates: { canonical: "/design-your-destiny" },
  openGraph: {
    title: "Design Your Destiny | Science Divine Foundation",
    description: "Explore the Design Your Destiny course by Science Divine Foundation.",
    url: "/design-your-destiny",
    images: ["/images/science-divine-og.png"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
