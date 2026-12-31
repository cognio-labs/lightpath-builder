import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mind Power Meditation | Science Divine",
  description: "Explore Mind Power Meditation to enhance focus and creativity and to manifest your desires with clarity.",
  alternates: { canonical: "/mind-power-meditation" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
