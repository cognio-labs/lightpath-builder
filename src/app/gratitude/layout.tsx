import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Power of Gratitude | Science Divine",
  description: "Gratitude focuses you on what you have rather than what is missing. Discover how it brings light to hard times.",
  alternates: { canonical: "/gratitude" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
