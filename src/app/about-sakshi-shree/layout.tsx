import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sakshi Shree: Spiritual Master and Mystic | Science Divine",
  description: "Meet Sakshi Shree, who guides seekers with specific spiritual processes and meditations suited to each person’s unique intrinsic nature.",
  alternates: { canonical: "/about-sakshi-shree" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
