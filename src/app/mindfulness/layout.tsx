import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mindfulness: Unlock Your Mind’s Potential | Science Divine",
  description: "Tame the chaos within and cultivate inner calm with mindfulness practices from Science Divine.",
  alternates: { canonical: "/mindfulness" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
