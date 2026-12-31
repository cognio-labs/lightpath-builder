import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials: Real Transformations | Science Divine",
  description: "Real people share, in their own words, how Sakshi Shree’s teachings changed their lives.",
  alternates: { canonical: "/testimonials" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
