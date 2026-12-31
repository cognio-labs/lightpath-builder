import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sakshi Shree Guruji’s Birthday Celebration | Science Divine",
  description: "A special meditation, pravachan and blessings programme celebrating Sakshi Shree Guruji’s birthday.",
  alternates: { canonical: "/birthday-event" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
