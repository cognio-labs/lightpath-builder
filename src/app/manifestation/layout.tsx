import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manifestation: Unleash Your Potential | Science Divine",
  description: "Cultivate positivity and align your beliefs with your highest potential through Sakshi Shree’s teachings.",
  alternates: { canonical: "/manifestation" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
