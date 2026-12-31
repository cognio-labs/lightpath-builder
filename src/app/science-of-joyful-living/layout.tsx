import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Science of Joyful Living Course | Science Divine",
  description: "Joy is a science. Learn its laws in the Science of Joyful Living course by Sakshi Shree.",
  alternates: { canonical: "/science-of-joyful-living" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
