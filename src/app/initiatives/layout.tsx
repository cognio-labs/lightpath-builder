import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Seva Initiatives | Science Divine",
  description: "Education, nourishment and holistic wellbeing initiatives run under the guidance of Sakshi Shree.",
  alternates: { canonical: "/initiatives" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
